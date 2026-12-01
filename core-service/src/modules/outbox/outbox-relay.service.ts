import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import { KafkaProducerService, TopicBatch } from "../../infrastructure/kafka/kafka-producer.service";
import { errorMessage, isKafkaUnavailable } from "../../infrastructure/kafka/kafka-errors";
import { outboxSignal } from "../../common/events/outbox-signal";

// Sa here provohet nje event qe deshton per shkak te VETE eventit (jo sepse Kafka eshte poshte).
const MAX_RETRIES = 5;
const BATCH_SIZE = 2000;
const BUSY_SLEEP_MS = 50; // kur batch-i ishte plot: ka me shume pune, vazhdo shpejt

// Kur s'ka pune, pritja rritet 200ms, 400ms, 800ms ... deri ne IDLE_MAX_SLEEP_MS.
// Eventet e reja e zgjojne relay-n menjehere (outboxSignal), keshtu qe pyetja e rregullt
// ne DB eshte vetem rrjete sigurie (p.sh. per evente te ngelura pas nje rrezimi).
const IDLE_MIN_SLEEP_MS = 200;
const IDLE_MAX_SLEEP_MS = Number(process.env.OUTBOX_IDLE_MAX_SLEEP_MS ?? 30_000);

// Kur Kafka eshte poshte: pritja rritet 1s, 2s, 4s, 8s ... deri ne 30s.
const KAFKA_DOWN_MIN_SLEEP_MS = 1_000;
const KAFKA_DOWN_MAX_SLEEP_MS = 30_000;

// Nje event qe ka ngelur PROCESSING me gjate se kaq (p.sh. procesi u rrezua ose u rinis
// ne mes te dergimit) merret perseri dhe dergohet.
const STALE_PROCESSING_SECONDS = 5 * 60;

const TX_MAX_WAIT_MS = Number(process.env.OUTBOX_TX_MAX_WAIT_MS ?? 10_000);
const TX_TIMEOUT_MS = Number(process.env.OUTBOX_TX_TIMEOUT_MS ?? 20_000);

interface OutboxEventRow {
  id: string;
  event_type: string;
  aggregate_id: string;
  payload: unknown;
  retry_count: number;
}

interface BatchResult {
  processed: number;
  kafkaDown: boolean;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

@Injectable()
export class OutboxRelayService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OutboxRelayService.name);
  private stopped = false;
  private loopPromise: Promise<void> | null = null;
  private kafkaDownStreak = 0;
  private idleDelay = IDLE_MIN_SLEEP_MS;
  private wake: (() => void) | null = null;
  private unsubscribe: (() => void) | null = null;

  constructor(
    private readonly prisma: PrismaService,
    private readonly kafkaProducer: KafkaProducerService,
  ) {}

  onModuleInit() {
    // U shkrua nje event i ri: kthe pritjen ne minimum dhe zgjo relay-n.
    this.unsubscribe = outboxSignal.subscribe(() => {
      this.idleDelay = IDLE_MIN_SLEEP_MS;
      this.wake?.();
    });
    this.loopPromise = this.runLoop();
  }

  async onModuleDestroy() {
    this.stopped = true;
    this.unsubscribe?.();
    this.wake?.();
    if (this.loopPromise) await this.loopPromise;
  }

  private async runLoop(): Promise<void> {
    while (!this.stopped) {
      let result: BatchResult = { processed: 0, kafkaDown: false };
      try {
        result = await this.relayOneBatch();
      } catch (err) {
        this.logger.error(`Outbox relay batch failed: ${errorMessage(err)}`);
      }

      if (result.kafkaDown) {
        this.kafkaDownStreak++;
        const delay = Math.min(
          KAFKA_DOWN_MIN_SLEEP_MS * 2 ** (this.kafkaDownStreak - 1),
          KAFKA_DOWN_MAX_SLEEP_MS,
        );
        this.logger.warn(
          `Kafka is unavailable (attempt ${this.kafkaDownStreak}). Events stay in the outbox; retrying in ${delay / 1000}s.`,
        );
        await this.sleepUnlessStopped(delay);
        continue;
      }

      if (this.kafkaDownStreak > 0) {
        this.logger.log(`Kafka is reachable again after ${this.kafkaDownStreak} failed attempts.`);
        this.kafkaDownStreak = 0;
      }

      if (result.processed >= BATCH_SIZE) {
        // Batch plot: ka me shume pune, vazhdo shpejt.
        this.idleDelay = IDLE_MIN_SLEEP_MS;
        await sleep(BUSY_SLEEP_MS);
      } else if (result.processed > 0) {
        this.idleDelay = IDLE_MIN_SLEEP_MS;
        await this.sleepUntilWoken(IDLE_MIN_SLEEP_MS);
      } else {
        // S'kishte asgje: prit pak me gjate heren tjeter.
        const delay = this.idleDelay;
        this.idleDelay = Math.min(this.idleDelay * 2, IDLE_MAX_SLEEP_MS);
        await this.sleepUntilWoken(delay);
      }
    }
  }

  // Fle deri ne `ms`, por zgjohet menjehere kur shkruhet nje event i ri ose kur ndalet aplikacioni.
  private sleepUntilWoken(ms: number): Promise<void> {
    if (this.stopped) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        this.wake = null;
        resolve();
      };
      const timer = setTimeout(done, ms);
      this.wake = done;
    });
  }

  private async sleepUnlessStopped(ms: number) {
    const until = Date.now() + ms;
    while (!this.stopped && Date.now() < until) {
      await sleep(Math.min(200, until - Date.now()));
    }
  }

  private async relayOneBatch(): Promise<BatchResult> {
    const events = await this.prisma.$transaction(
      async (tx) => {
        // PENDING, ose PROCESSING qe ka ngelur pa u perfunduar (procesi u rrezua ne mes).
        const rows = await tx.$queryRaw<OutboxEventRow[]>`
          SELECT id, event_type, aggregate_id, payload, retry_count
          FROM kafka_events
          WHERE retry_count < ${MAX_RETRIES}
            AND (
              status = 'PENDING'
              OR (
                status = 'PROCESSING'
                AND (
                  processing_started_at IS NULL
                  OR processing_started_at < (NOW() AT TIME ZONE 'UTC') - make_interval(secs => ${STALE_PROCESSING_SECONDS})
                )
              )
            )
          ORDER BY created_at ASC
          LIMIT ${BATCH_SIZE}
          FOR UPDATE SKIP LOCKED
        `;

        if (rows.length === 0) return [];

        await tx.kafkaEvent.updateMany({
          where: { id: { in: rows.map((r) => r.id) } },
          data: { status: "PROCESSING", processingStartedAt: new Date() },
        });

        return rows;
      },
      {
        maxWait: TX_MAX_WAIT_MS,
        timeout: TX_TIMEOUT_MS,
      },
    );

    if (events.length === 0) return { processed: 0, kafkaDown: false };

    const byTopic = new Map<string, OutboxEventRow[]>();
    for (const event of events) {
      const arr = byTopic.get(event.event_type) ?? [];
      arr.push(event);
      byTopic.set(event.event_type, arr);
    }

    const topicBatches: TopicBatch[] = Array.from(byTopic.entries()).map(([topic, rows]) => ({
      topic,
      // x-event-id = id unike e eventit ne outbox. Mbetet e njejta edhe nese eventi dergohet
      // dy here, keshtu qe consumer-at mund ta njohin dublikatin.
      messages: rows.map((r) => ({
        key: r.aggregate_id,
        value: JSON.stringify(r.payload),
        headers: { "x-event-id": r.id },
      })),
    }));

    // 1) Provo te gjithe batch-in njeheresh.
    try {
      await this.kafkaProducer.sendBatch(topicBatches);
    } catch (err) {
      if (isKafkaUnavailable(err)) {
        // Kafka eshte poshte: ktheji ne PENDING PA ua rritur retry_count, qe te mos behen FAILED.
        await this.releaseToPending(events.map((e) => e.id));
        return { processed: 0, kafkaDown: true };
      }

      this.logger.warn(`sendBatch failed (${errorMessage(err)}), falling back to per-event send for this batch.`);
      return this.sendOneByOne(events);
    }

    await this.markPublished(events.map((e) => e.id));
    return { processed: events.length, kafkaDown: false };
  }

  // 2) Nese batch-i deshtoi per arsye te nje eventi te caktuar, dergoji nje nga nje
  //    qe te gjejme cili event ka problem pa i bllokuar te tjeret.
  private async sendOneByOne(events: OutboxEventRow[]): Promise<BatchResult> {
    for (let i = 0; i < events.length; i++) {
      const event = events[i];

      try {
        await this.kafkaProducer.send(event.event_type, event.aggregate_id, event.payload, {
          "x-event-id": event.id,
        });
      } catch (err) {
        if (isKafkaUnavailable(err)) {
          // Kafka ra ne mes: ky dhe te gjithe te mbeturit kthehen ne PENDING pa humbur riprovime.
          await this.releaseToPending(events.slice(i).map((e) => e.id));
          return { processed: i, kafkaDown: true };
        }

        const newRetryCount = event.retry_count + 1;
        await this.prisma.kafkaEvent.update({
          where: { id: event.id },
          data: {
            retryCount: newRetryCount,
            status: newRetryCount >= MAX_RETRIES ? "FAILED" : "PENDING",
            processingStartedAt: null,
          },
        });
        this.logger.error(
          `Failed to publish event ${event.id} (${event.event_type}), attempt ${newRetryCount}/${MAX_RETRIES}: ${errorMessage(err)}`,
        );
        continue;
      }

      // Jashte try-it: nese deshton vetem shenimi ne DB, eventi NUK numerohet si deshtim i Kafka-s.
      // Ngel PROCESSING dhe pas 5 min merret perseri (mund te dergohet dy here, por s'humbet).
      await this.markPublished([event.id]);
    }

    return { processed: events.length, kafkaDown: false };
  }

  private async markPublished(ids: string[]) {
    await this.prisma.kafkaEvent.updateMany({
      where: { id: { in: ids } },
      data: { status: "PUBLISHED", publishedAt: new Date(), processingStartedAt: null },
    });
  }

  private async releaseToPending(ids: string[]) {
    if (ids.length === 0) return;
    await this.prisma.kafkaEvent.updateMany({
      where: { id: { in: ids } },
      data: { status: "PENDING", processingStartedAt: null },
    });
  }

  @Cron(CronExpression.EVERY_HOUR)
  async cleanupOldEvents() {
    const publishedCutoff = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const failedCutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [publishedResult, failedResult] = await Promise.all([
      this.prisma.kafkaEvent.deleteMany({
        where: { status: "PUBLISHED", publishedAt: { lt: publishedCutoff } },
      }),
      this.prisma.kafkaEvent.deleteMany({
        where: { status: "FAILED", createdAt: { lt: failedCutoff } },
      }),
    ]);

    if (publishedResult.count > 0 || failedResult.count > 0) {
      this.logger.log(`Cleanup: ${publishedResult.count} published, ${failedResult.count} failed events removed`);
    }
  }
}