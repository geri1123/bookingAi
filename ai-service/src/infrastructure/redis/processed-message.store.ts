import { Inject, Injectable } from "@nestjs/common";
import Redis from "ioredis";
import { REDIS_CLIENT } from "./redis.constants";

// Mban mend pergjigjen per cdo mesazh te perpunuar (sipas messageId).
// Nese communication-service e dergon perseri te njejtin mesazh (riprovim pas timeout-i
// ose pas nje deshtimi te dergimit ne Meta), kthejme pergjigjen e ruajtur ne vend qe ta
// perpunojme nga e para: pa numeruar perseri mesazhin ne billing, pa e shtuar dy here
// ne histori dhe pa ekzekutuar perseri veglat (p.sh. rezervimin).
const TTL_SECONDS = 7 * 24 * 60 * 60;

@Injectable()
export class ProcessedMessageStore {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  private key(businessId: string, messageId: string): string {
    return `ai:processed-message:${businessId}:${messageId}`;
  }

  // Kthen pergjigjen e ruajtur, ose null nese mesazhi s'eshte perpunuar me pare.
  async getReply(businessId: string, messageId: string): Promise<string | null> {
    return this.redis.get(this.key(businessId, messageId));
  }

  async saveReply(businessId: string, messageId: string, replyText: string): Promise<void> {
    await this.redis.set(this.key(businessId, messageId), replyText, "EX", TTL_SECONDS);
  }
}