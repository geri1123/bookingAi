import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { KafkaConfig } from "kafkajs";

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService) {}

  get serviceName(): string {
    return "billing-service";
  }

  get kafkaBroker(): string {
    return this.configService.get<string>("KAFKA_BROKER", "localhost:9092");
  }


  get kafkaClientConfig(): KafkaConfig {
    const username = this.configService.get<string>("KAFKA_SASL_USERNAME");
    const password = this.configService.get<string>("KAFKA_SASL_PASSWORD");
    const brokers = [this.kafkaBroker];

    if (!username || !password) {
      return { brokers };
    }

    const mechanism = this.configService.get<"plain" | "scram-sha-256" | "scram-sha-512">(
      "KAFKA_SASL_MECHANISM",
      "scram-sha-256",
    );
    return { brokers, ssl: true, sasl: { mechanism, username, password } as KafkaConfig["sasl"] };
  }

  get port(): number {
    return Number(this.configService.get<number>("PORT", 8083));
  }

  get internalApiKey(): string {
    const key = this.configService.get<string>("INTERNAL_API_KEY");
    if (!key || key.length < 16) {
      throw new Error("INTERNAL_API_KEY duhet te jete i vendosur (min 16 karaktere).");
    }
    return key;
  }

  get paddleWebhookSecret(): string {
    const secret = this.configService.get<string>("PADDLE_WEBHOOK_SECRET");
    if (!secret) {
      throw new Error("PADDLE_WEBHOOK_SECRET duhet te jete i vendosur (nga Paddle Dashboard).");
    }
    return secret;
  }
  get paddleApiKey(): string {
  const key = this.configService.get<string>("PADDLE_API_KEY");
  if (!key) {
    throw new Error("PADDLE_API_KEY duhet te jete i vendosur (Developer Tools -> Authentication).");
  }
  return key;
}

get paddleApiBaseUrl(): string {
  return this.configService.get<string>("PADDLE_API_BASE_URL", "https://sandbox-api.paddle.com");
}
  // Sa dite para fundit te periudhes dergohet email-i "plani perfundon se shpejti"
  // (vetem kur rinovimi automatik eshte i fikur). P.sh. 1 = nje dite para.
  get expiryReminderDays(): number {
    const days = Number(this.configService.get<string>("SUBSCRIPTION_EXPIRY_REMINDER_DAYS", "2"));
    return Number.isFinite(days) && days > 0 ? days : 2;
  }

  get coreServiceUrl(): string {
    return this.configService.getOrThrow<string>("CORE_SERVICE_URL");
  }

  get jwtAccessSecret(): string {
    const secret = this.configService.get<string>("JWT_ACCESS_SECRET");
    if (!secret || secret.length < 32) {
      throw new Error(
        "JWT_ACCESS_SECRET duhet te jete i vendosur (min 32 karaktere) — I NJEJTI si te core-service.",
      );
    }
    return secret;
  }
    get topupPriceId(): string {
    const id = this.configService.get<string>("PADDLE_TOPUP_PRICE_ID");
    if (!id) {
      throw new Error("PADDLE_TOPUP_PRICE_ID duhet te jete i vendosur (Paddle > Catalog > Products).");
    }
    return id;
  }

  // get topupMessageCount(): number {
  //   return Number(this.configService.get<number>("TOPUP_MESSAGE_COUNT", 500));
  // }
  get topupMessageCount(): number {
    return Number(this.configService.get<number>("TOPUP_MESSAGE_COUNT", 500));
  }

  // Cmimi i top-up-it (ne cent) - vetem PER SHFAQJE te frontend-i, s'perdoret
  // fare per faturim real (ai llogaritet nga vete Paddle, sipas price_id).
  // Mbaje ne sinkron dorazi kur ndryshon cmimin te Paddle Dashboard.
  get topupPriceCents(): number {
    return Number(this.configService.get<number>("TOPUP_PRICE_CENTS", 2200));
  }
}