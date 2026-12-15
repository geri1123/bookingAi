// src/infrastructure/kafka/kafka-consumer.service.ts
import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Consumer, EachMessagePayload, Producer } from 'kafkajs';
import { AppConfigService } from '../../config/config.service';

type MessageHandler = (payload: EachMessagePayload) => Promise<void>;

// Sa here provohet nje mesazh brenda consumer-it para se te shkoje ne DLQ.
const MAX_ATTEMPTS = 5;
// Pritja mes provave: 1s, 2s, 4s, 8s.
const RETRY_BASE_DELAY_MS = 1_000;
// Kur consumer-i ndalet dhe kafkajs s'e rinis vete, e rinisim ne pas kaq kohe.
const RESTART_DELAY_MS = 5_000;
// Mesazhet qe deshtojne te gjitha provat shkojne ne "<topic>.dlq" (dead-letter queue).
const DLQ_SUFFIX = '.dlq';
// Sa partition perpunon njekohesisht nje instance. Mesazhet me te njejtin key (p.sh. i njejti
// rezervim) jane gjithmone ne te njejtin partition, keshtu qe radha e tyre ruhet.
const PARTITIONS_CONSUMED_CONCURRENTLY = Number(process.env.KAFKA_PARTITIONS_CONSUMED_CONCURRENTLY ?? 3);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const errorMessage = (err: unknown) => (err instanceof Error ? err.message : String(err));

@Injectable()
export class KafkaConsumerService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(KafkaConsumerService.name);
  private readonly kafka: Kafka;
  private consumer: Consumer | null = null;
  private dlqProducer: Promise<Producer> | null = null;

  // routing: topic -> LISTA e handlers te biznesit qe jane regjistruar per te
  private readonly handlers = new Map<string, MessageHandler[]>();

  private started = false;
  private stopping = false;
  private restartTimer: NodeJS.Timeout | null = null;

  constructor(private readonly appConfig: AppConfigService) {
    this.kafka = new Kafka({
      clientId: this.appConfig.serviceName,
      ...this.appConfig.kafkaClientConfig,
    });
  }

  // Vetem regjistron handler-in. Lidhja me Kafka behet ne onApplicationBootstrap,
  // pasi te gjithe consumer-at (ne onModuleInit) te kene thirrur subscribe().
  async subscribe(topics: string[], handler: MessageHandler): Promise<void> {
    if (this.started) {
      throw new Error('KafkaConsumerService.subscribe() duhet thirrur ne onModuleInit, para se te niset aplikacioni.');
    }
    for (const topic of topics) {
      const existing = this.handlers.get(topic) ?? [];
      existing.push(handler);
      this.handlers.set(topic, existing);
    }
  }

  onApplicationBootstrap(): void {
    if (this.handlers.size === 0) return;
    this.started = true;
    // Mos e blloko nisjen e aplikacionit nese Kafka s'eshte gati: provon vete perseri.
    void this.start();
  }

  async onModuleDestroy(): Promise<void> {
    this.stopping = true;
    if (this.restartTimer) clearTimeout(this.restartTimer);
    try {
      await this.consumer?.disconnect();
    } catch {
      // gjate mbylljes s'ka rendesi
    }
    try {
      if (this.dlqProducer) await (await this.dlqProducer).disconnect();
    } catch {
      // gjate mbylljes s'ka rendesi
    }
  }

  private async start(): Promise<void> {
    if (this.stopping) return;

    const consumer = this.kafka.consumer({ groupId: this.appConfig.serviceName });
    this.consumer = consumer;

    consumer.on(consumer.events.CRASH, ({ payload }) => {
      // Kur restart=true, kafkajs e rinis vete. Kur restart=false (p.sh. "group coordinator
      // not available" kur Kafka sapo eshte nisur), consumer-i ndalet pergjithmone, ndaj e rinisim ne.
      if (!payload.restart) {
        this.logger.error(
          `Kafka consumer stopped (${payload.error.message}). Restarting in ${RESTART_DELAY_MS / 1000}s.`,
        );
        this.scheduleRestart();
      }
    });

    try {
      await consumer.connect();
      await consumer.subscribe({
        topics: [...this.handlers.keys()],
        // Vlen vetem kur grupi s'ka ende offset te ruajtur (here e pare). Per email-et NUK lexojme
        // nga fillimi: perndryshe nje nisje e re do te ridergonte email-e te vjetra (verifikime,
        // rezervime te kaluara) te gjitha eventeve qe ka ende Kafka.
        fromBeginning: false,
      });
      await consumer.run({
        partitionsConsumedConcurrently: PARTITIONS_CONSUMED_CONCURRENTLY,
        eachMessage: (payload) => this.handleMessage(payload),
      });
      this.logger.log(`Kafka consumer running on ${this.handlers.size} topics.`);
    } catch (err) {
      this.logger.error(
        `Kafka consumer failed to start (${errorMessage(err)}). Retrying in ${RESTART_DELAY_MS / 1000}s.`,
      );
      this.scheduleRestart();
    }
  }

  private scheduleRestart(): void {
    if (this.stopping || this.restartTimer) return;
    this.restartTimer = setTimeout(async () => {
      this.restartTimer = null;
      const old = this.consumer;
      this.consumer = null;
      try {
        await old?.disconnect();
      } catch {
        // mund te jete shkeputur tashme
      }
      await this.start();
    }, RESTART_DELAY_MS);
  }

  private async handleMessage(payload: EachMessagePayload): Promise<void> {
    const { topic, partition, message } = payload;
    let pending = this.handlers.get(topic) ?? [];
    if (pending.length === 0) {
      this.logger.warn(`No handler registered for topic: ${topic}`);
      return;
    }

    let errors: unknown[] = [];
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      // Te gjithe handlers ne paralel; njeri s'e bllokon tjetrin.
      const results = await Promise.allSettled(pending.map((h) => h(payload)));
      const failed = pending.filter((_, i) => results[i].status === 'rejected');
      errors = results
        .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
        .map((r) => r.reason);

      if (failed.length === 0) return; // sukses: kafkajs e ben commit offset-in

      if (attempt < MAX_ATTEMPTS) {
        const delay = RETRY_BASE_DELAY_MS * 2 ** (attempt - 1);
        this.logger.warn(
          `${failed.length} handler(s) failed for ${topic}[${partition}]@${message.offset} ` +
            `(attempt ${attempt}/${MAX_ATTEMPTS}), retrying in ${delay / 1000}s: ${errors.map(errorMessage).join(' | ')}`,
        );
        await this.sleepWithHeartbeat(delay, payload.heartbeat);
        pending = failed; // riprovo VETEM ata qe deshtuan
      }
    }

    // Te gjitha provat deshtuan: ruaje ne DLQ qe te mos humbase dhe te mos bllokoje mesazhet e tjera.
    // Nese edhe DLQ deshton (p.sh. Kafka poshte), gabimi ngrihet: offset-i NUK behet commit
    // dhe kafkajs e jep mesazhin perseri me vone.
    await this.sendToDlq(payload, errors);
  }

  // Gjate pritjes i thote Kafka-s "jam gjalle", qe te mos e nxjerre consumer-in nga grupi.
  private async sleepWithHeartbeat(ms: number, heartbeat: () => Promise<void>): Promise<void> {
    const until = Date.now() + ms;
    while (!this.stopping && Date.now() < until) {
      await sleep(Math.min(1_000, until - Date.now()));
      await heartbeat();
    }
  }

  private getDlqProducer(): Promise<Producer> {
    if (!this.dlqProducer) {
      const producer = this.kafka.producer();
      this.dlqProducer = producer
        .connect()
        .then(() => producer)
        .catch((err) => {
          this.dlqProducer = null;
          throw err;
        });
    }
    return this.dlqProducer;
  }

  private async sendToDlq({ topic, partition, message }: EachMessagePayload, errors: unknown[]): Promise<void> {
    const dlqTopic = `${topic}${DLQ_SUFFIX}`;
    const reason = errors.map(errorMessage).join(' | ').slice(0, 1_000);

    const producer = await this.getDlqProducer();
    await producer.send({
      topic: dlqTopic,
      acks: -1,
      messages: [
        {
          key: message.key,
          value: message.value,
          headers: {
            ...message.headers,
            'x-original-topic': topic,
            'x-original-partition': String(partition),
            'x-original-offset': message.offset,
            'x-consumer-group': this.appConfig.serviceName,
            'x-error': reason,
            'x-failed-at': new Date().toISOString(),
          },
        },
      ],
    });

    this.logger.error(
      `Message ${topic}[${partition}]@${message.offset} failed ${MAX_ATTEMPTS} times, moved to ${dlqTopic}: ${reason}`,
    );
  }
}