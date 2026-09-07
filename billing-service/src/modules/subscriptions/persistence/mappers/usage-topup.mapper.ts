import { UsageTopup as PrismaUsageTopup } from "../../../../generated/prisma-client";
import { UsageTopupEntity } from "../../domain/entities/usage-topup.entity";

export class UsageTopupMapper {
  static toDomain(raw: PrismaUsageTopup): UsageTopupEntity {
    return UsageTopupEntity.reconstitute({
      id: raw.id,
      businessId: raw.businessId,
      periodStart: raw.periodStart,
      extraMessages: raw.extraMessages,
      paddleTransactionId: raw.paddleTransactionId,
      createdAt: raw.createdAt,
    });
  }
}