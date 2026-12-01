// src/infrastructure/kafka/kafka-producer.service.ts
import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Producer } from 'kafkajs';
import { AppConfigService } from '../../config/config.service';
import { errorMessage } from './kafka-errors';

export interface BatchMessage {
  key: string;
  value: string;
  // p.sh. { "x-event-id": "<id e outbox-it>" } - consumer-at e perdorin per idempotency
  headers?: Record<string, string>;
}

export interface TopicBatch {
  topic: string;
  messages: BatchMessage[];
}

@Injectable()
export class KafkaProducerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(KafkaProducerService.name);
  private kafka: Kafka;
  private producer: Producer;
  private connecting: Promise<void> | null = null;

  constructor(private appConfig: AppConfigService) {
    this.kafka = new Kafka({
      clientId: this.appConfig.serviceName,
      ...this.appConfig.kafkaClientConfig,
    });
    this.producer = this.kafka.producer();
    this.producer.on(this.producer.events.DISCONNECT, () => {
      this.connecting = null;
    });
  }

  // Nese Kafka eshte poshte kur niset aplikacioni, NUK e rrezojme core-service.
  // Eventet mbeten ne outbox dhe dergohen kur Kafka te kthehet.
  onModuleInit() {
    this.ensureConnected().catch((err) =>
      this.logger.warn(`Kafka is not reachable yet, will retry on next send: ${errorMessage(err)}`),
    );
  }

  async onModuleDestroy() {
    if (!this.connecting) return;
    try {
      await this.producer.disconnect();
    } catch {
      // gjate mbylljes s'ka rendesi
    }
  }

  private ensureConnected(): Promise<void> {
    if (!this.connecting) {
      this.connecting = this.producer.connect().catch((err) => {
        this.connecting = null;
        throw err;
      });
    }
    return this.connecting;
  }

  async send(topic: string, key: string, payload: unknown, headers?: Record<string, string>) {
    await this.ensureConnected();
    await this.producer.send({
      topic,
      acks: -1, // prit derisa Kafka ta kete ruajtur mesazhin
      messages: [{ key, value: JSON.stringify(payload), headers }],
    });
  }

  async sendBatch(topicBatches: TopicBatch[]): Promise<void> {
    if (topicBatches.length === 0) return;

    await this.ensureConnected();
    await this.producer.sendBatch({
      acks: -1,
      topicMessages: topicBatches.map(({ topic, messages }) => ({
        topic,
        messages: messages.map((m) => ({ key: m.key, value: m.value, headers: m.headers })),
      })),
    });
  }
}