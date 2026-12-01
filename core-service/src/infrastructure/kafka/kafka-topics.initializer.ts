import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { Kafka } from "kafkajs";
import { AppConfigService } from "../../config/config.service";

const REQUIRED_TOPICS = [
  "user.email-verification.requested",
  "user.welcome-email.requested",
  "user.created",
  "user.updated",
  "business.created",
  "business.activated",
  "business.setup-reminder",
  "business.setup-reminder-check",
  "service.created",
  "employee.created",
  "schedule.created",
  "invitation.sent",
  "invitation.accepted",
  "reservation.created",
  "reservation.cancelled",
  "reservation.rescheduled",
  "resource.created",
  "business.profile-image.updated",
  "business.location.updated",
  "user.password-reset.requested",
  "subscription.created",
  "subscription.canceled",
  "subscription.message-limit-reached",
  "subscription.expired",
];

// Topic-at me shume trafik mund te kene me shume partition se parazgjedhja.
const HIGH_VOLUME_TOPICS: Record<string, number> = {
  "business.setup-reminder-check": 6,
};

// Dead-letter topic-at (KafkaConsumerService i con ketu mesazhet qe deshtojne 5 here).
// Krijohen ketu qe te ekzistojne edhe kur Kafka e prodhimit s'i krijon vete.
const DLQ_SUFFIX = ".dlq";
const DLQ_PARTITIONS = 1;

@Injectable()
export class KafkaTopicsInitializer implements OnModuleInit {
  private readonly logger = new Logger(KafkaTopicsInitializer.name);

  constructor(private readonly appConfig: AppConfigService) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: `${this.appConfig.serviceName}-admin`,
      ...this.appConfig.kafkaClientConfig,
    });

    const admin = kafka.admin();
    try {
      await admin.connect();

      // Sa partition duhet te kete cdo topic.
      const wanted = new Map<string, number>();
      for (const topic of new Set(REQUIRED_TOPICS)) {
        wanted.set(topic, Math.max(HIGH_VOLUME_TOPICS[topic] ?? 0, this.appConfig.kafkaTopicPartitions));
        wanted.set(`${topic}${DLQ_SUFFIX}`, DLQ_PARTITIONS);
      }

      const existingTopics = new Set(await admin.listTopics());

      // 1) Krijo topic-at qe mungojne.
      const missing = [...wanted.keys()].filter((t) => !existingTopics.has(t));
      if (missing.length > 0) {
        await admin.createTopics({
          waitForLeaders: true,
          topics: missing.map((topic) => ({
            topic,
            numPartitions: wanted.get(topic)!,
            replicationFactor: this.appConfig.kafkaTopicReplicationFactor,
          })),
        });
        this.logger.log(`Created missing Kafka topics: ${missing.join(", ")}`);
      }

      // 2) Rrit partition-et e topic-ave ekzistues qe kane me pak se duhet.
      //    Kafka lejon vetem rritjen (jo zvogelimin) e partition-eve.
      const existing = [...wanted.keys()].filter((t) => existingTopics.has(t));
      if (existing.length > 0) {
        const metadata = await admin.fetchTopicMetadata({ topics: existing });
        const toGrow = metadata.topics
          .filter((t) => t.partitions.length < (wanted.get(t.name) ?? 0))
          .map((t) => ({ topic: t.name, count: wanted.get(t.name)! }));

        if (toGrow.length > 0) {
          await admin.createPartitions({ topicPartitions: toGrow });
          this.logger.log(
            `Increased partitions: ${toGrow.map((t) => `${t.topic} -> ${t.count}`).join(", ")}`,
          );
        }
      }

      if (missing.length === 0) {
        this.logger.log("All required Kafka topics already exist.");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Failed to initialize Kafka topics: ${message}`);
    } finally {
      await admin.disconnect().catch(() => undefined);
    }
  }
}