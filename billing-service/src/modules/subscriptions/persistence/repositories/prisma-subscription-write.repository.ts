import { Injectable } from "@nestjs/common";

import { Prisma } from "../../../../generated/prisma-client";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { SubscriptionWriteRepository } from "../../domain/repositories/subscription-write.repository";
import { SubscriptionEntity } from "../../domain/entities/subscription.entity";
import { TransactionContext } from "../../../../common/domain/transaction-context";
import { SubscriptionMapper } from "../mappers/subscription.mapper";

@Injectable()
export class PrismaSubscriptionWriteRepository implements SubscriptionWriteRepository {
  constructor(private readonly prisma: PrismaService) {}


  async create(subscription: SubscriptionEntity, tx?: TransactionContext): Promise<SubscriptionEntity> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const created = await client.subscription.create({
      data: SubscriptionMapper.toPersistence(subscription),
    });
    return SubscriptionMapper.toDomain(created);
  }

  async update(subscription: SubscriptionEntity, tx?: TransactionContext): Promise<SubscriptionEntity> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const updated = await client.subscription.update({
      where: { id: subscription.id },
      data: SubscriptionMapper.toPersistence(subscription),
    });
    return SubscriptionMapper.toDomain(updated);
  }
  async markExpiredNotifiedIfFirstTime(businessId: string, tx?: TransactionContext): Promise<boolean> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const rows = await client.$queryRaw<{ id: string }[]>`
      UPDATE subscriptions
      SET expired_notified_at = now()
      WHERE business_id = ${businessId} AND expired_notified_at IS NULL
      RETURNING id
    `;
    return rows.length > 0;
  }

  async markExpiryReminderSentIfFirstTime(
    subscriptionId: string,
    periodEnd: Date,
    tx?: TransactionContext,
  ): Promise<boolean> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    // 1 UPDATE i vetem: me disa instanca njekohesisht, vetem njera e merr (count = 1).
    // Kushtet kontrollohen perseri ketu: nese biznesi e rindezi rinovimin ose periudha ndryshoi
    // ndermjet kohes, s'dergohet asgje.
    const result = await client.subscription.updateMany({
      where: {
        id: subscriptionId,
        status: "ACTIVE",
        autoRenew: false,
        currentPeriodEnd: periodEnd,
        OR: [{ expiryReminderSentFor: null }, { expiryReminderSentFor: { not: periodEnd } }],
      },
      data: { expiryReminderSentFor: periodEnd },
    });
    return result.count > 0;
  }
}