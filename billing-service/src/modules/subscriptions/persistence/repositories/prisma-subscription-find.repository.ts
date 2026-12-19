import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { Prisma } from "../../../../generated/prisma-client";
import { TransactionContext } from "../../../../common/domain/transaction-context";
import {
  EndingSoonSubscription,
  SubscriptionFindRepository,
} from "../../domain/repositories/subscription-find.repository";
import { SubscriptionEntity } from "../../domain/entities/subscription.entity";
import { SubscriptionMapper } from "../mappers/subscription.mapper";

@Injectable()
export class PrismaSubscriptionFindRepository implements SubscriptionFindRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByBusinessId(businessId: string): Promise<SubscriptionEntity | null> {
    const row = await this.prisma.subscription.findUnique({ where: { businessId } });
    return row ? SubscriptionMapper.toDomain(row) : null;
  }

  async findByBusinessIds(businessIds: string[]): Promise<SubscriptionEntity[]> {
    if (businessIds.length === 0) return [];
    const rows = await this.prisma.subscription.findMany({ where: { businessId: { in: businessIds } } });
    return rows.map(SubscriptionMapper.toDomain);
  }

  async findByExternalReference(externalReference: string): Promise<SubscriptionEntity | null> {
    const row = await this.prisma.subscription.findFirst({ where: { externalReference } });
    return row ? SubscriptionMapper.toDomain(row) : null;
  }

  async findActiveExpiringBefore(date: Date): Promise<SubscriptionEntity[]> {
    const rows = await this.prisma.subscription.findMany({
       where: { status: "ACTIVE", currentPeriodEnd: { lt: date } },
    });
    return rows.map(SubscriptionMapper.toDomain);
  }

  async findEndingSoonWithoutReminder(from: Date, until: Date): Promise<EndingSoonSubscription[]> {
    const rows = await this.prisma.subscription.findMany({
      where: {
        status: "ACTIVE",
        autoRenew: false,
        currentPeriodEnd: { gt: from, lte: until },
        plan: { tier: { not: "FREE" } },
      },
      select: {
        id: true,
        businessId: true,
        currentPeriodEnd: true,
        expiryReminderSentFor: true,
        plan: { select: { name: true } },
      },
      orderBy: { currentPeriodEnd: "asc" },
    });

    // Kujtesa ruhet per nje fund periudhe te caktuar: nese periudha ndryshoi, dergohet perseri.
    return rows
      .filter((row) => row.expiryReminderSentFor?.getTime() !== row.currentPeriodEnd.getTime())
      .map((row) => ({
        id: row.id,
        businessId: row.businessId,
        planName: row.plan.name,
        currentPeriodEnd: row.currentPeriodEnd,
      }));
  }

  async lockById(id: string, tx: TransactionContext): Promise<SubscriptionEntity | null> {
    const client = tx as Prisma.TransactionClient;
    const locked = await client.$queryRaw<{ id: string }[]>`
      SELECT id FROM subscriptions WHERE id = ${id} FOR UPDATE SKIP LOCKED
    `;
    if (locked.length === 0) return null;
    const row = await client.subscription.findUnique({ where: { id } });
    return row ? SubscriptionMapper.toDomain(row) : null;
  }
}