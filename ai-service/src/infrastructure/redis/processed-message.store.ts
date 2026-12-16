import { Inject, Injectable } from "@nestjs/common";
import Redis from "ioredis";
import { REDIS_CLIENT } from "./redis.constants";


const TTL_SECONDS = 24 * 60 * 60;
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