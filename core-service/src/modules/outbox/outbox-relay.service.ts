import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { PrismaService } from "../../infrastructure/prisma/prisma.service";
import { KafkaProducerService, TopicBatch } from "../../infrastructure/kafka/kafka-producer.service";
import { errorMessage, isKafkaUnavailable } from "../../infrastructure/kafka/kafka-errors";
import { outboxSignal } from "../../common/events/outbox-signal";
import { JobLockService } from "../../infrastructure/persistence/job-lock/job-lock.service";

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

// --- Pastrimi i tabeles (cron) ---
// Sa kohe mbahen eventet PUBLISHED. Me shume trafik, ule (p.sh. 24) qe tabela te mos rritet pa fund.
const PUBLISHED_RETENTION_HOURS = Number(process.env.OUTBOX_PUBLISHED_RETENTION_HOURS ?? 7 * 24);
const FAILED_RETENTION_DAYS = Number(process.env.OUTBOX_FAILED_RETENTION_DAYS ?? 30);
// Fshihen me copa, jo me nje DELETE gjigant: secila cope eshte transaction i shkurter,
// nuk bllokon relay-n dhe nuk mbush WAL-in njeheresh.
const CLEANUP_BATCH_SIZE = 5_000;
const CLEANUP_PAUSE_MS = 100;
// Nese ka shume per te fshire, ndalo pas kaq kohe; pjesa tjeter fshihet heren tjeter.
const CLEANUP_TIME_BUDGET_MS = 10 * 60 * 1000;
const CLEANUP_LOCK_TTL_MS = CLEANUP_TIME_BUDGET_MS + 5 * 60 * 1000;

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
    private readonly jobLock: JobLockService,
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
        // 1) PENDING sipas rendit. Query i thjeshte qe perdor direkt indeksin (status, created_at)
        //    dhe ndalet pas LIMIT, edhe kur ne tabele ka miliona evente ne pritje.
        //    (Me "status = 'PENDING' OR status = 'PROCESSING'" Postgres i renditte TE GJITHA
        //    rreshtat ne pritje para LIMIT-it, gje qe behet e ngadalte kur ka shume backlog.)
        const pending = await tx.$queryRaw<OutboxEventRow[]>`
          SELECT id, event_type, aggregate_id, payload, retry_count
          FROM kafka_events
          WHERE status = 'PENDING'
            AND retry_count < ${MAX_RETRIES}
          ORDER BY created_at ASC
          LIMIT ${BATCH_SIZE}
          FOR UPDATE SKIP LOCKED
        `;

        // 2) PROCESSING te ngelura (procesi u rrezua ne mes te dergimit). Jane pak, prandaj
        //    kerkohen vetem nese ka vend te lire ne batch.
        let stale: OutboxEventRow[] = [];
        const remaining = BATCH_SIZE - pending.length;
        if (remaining > 0) {
          const staleBefore = new Date(Date.now() - STALE_PROCESSING_SECONDS * 1000);
          stale = await tx.$queryRaw<OutboxEventRow[]>`
            SELECT id, event_type, aggregate_id, payload, retry_count
            FROM kafka_events
            WHERE status = 'PROCESSING'
              AND retry_count < ${MAX_RETRIES}
              AND (processing_started_at IS NULL OR processing_started_at < ${staleBefore})
            ORDER BY created_at ASC
            LIMIT ${remaining}
            FOR UPDATE SKIP LOCKED
          `;
        }

        const rows = [...stale, ...pending];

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

  // Ekzekutohet nga VETEM NJE instance (JobLockService). Te tjerat e kalojne kete ore.
  @Cron(CronExpression.EVERY_HOUR)
  async cleanupOldEvents() {
    await this.jobLock.runExclusive("outbox-cleanup", CLEANUP_LOCK_TTL_MS, async () => {
      const deadline = Date.now() + CLEANUP_TIME_BUDGET_MS;
      const publishedCutoff = new Date(Date.now() - PUBLISHED_RETENTION_HOURS * 60 * 60 * 1000);
      const failedCutoff = new Date(Date.now() - FAILED_RETENTION_DAYS * 24 * 60 * 60 * 1000);

      const published = await this.deleteInBatches(deadline, (limit) =>
        this.prisma.$executeRaw`
          DELETE FROM kafka_events
          WHERE id IN (
            SELECT id FROM kafka_events
            WHERE status = 'PUBLISHED' AND published_at < ${publishedCutoff}
            LIMIT ${limit}
          )
        `,
      );

      const failed = await this.deleteInBatches(deadline, (limit) =>
        this.prisma.$executeRaw`
          DELETE FROM kafka_events
          WHERE id IN (
            SELECT id FROM kafka_events
            WHERE status = 'FAILED' AND created_at < ${failedCutoff}
            LIMIT ${limit}
          )
        `,
      );

      if (published > 0 || failed > 0) {
        this.logger.log(`Cleanup: ${published} published, ${failed} failed events removed`);
      }
      if (Date.now() >= deadline) {
        this.logger.warn("Cleanup arriti limitin e kohes; pjesa tjeter fshihet ne oren e ardhshme.");
      }

      // Eventet FAILED nuk u derguan kurre: duhet t'i shohe dikush para se te fshihen.
      const failedNow = await this.prisma.kafkaEvent.count({ where: { status: "FAILED" } });
      if (failedNow > 0) {
        this.logger.warn(
          `Ka ${failedNow} evente FAILED ne outbox (fshihen pas ${FAILED_RETENTION_DAYS} ditesh). Kontrolloji!`,
        );
      }
    });
  }

  // Fshin me copa derisa s'ka me, ose derisa mbaron koha. Kthen sa u fshine gjithsej.
  private async deleteInBatches(deadline: number, deleteBatch: (limit: number) => Promise<number>): Promise<number> {
    let total = 0;
    while (!this.stopped && Date.now() < deadline) {
      const deleted = await deleteBatch(CLEANUP_BATCH_SIZE);
      total += deleted;
      if (deleted < CLEANUP_BATCH_SIZE) break;
      await sleep(CLEANUP_PAUSE_MS);
    }
    return total;
  }
}