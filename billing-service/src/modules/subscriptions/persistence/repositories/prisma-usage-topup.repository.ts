import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { Prisma } from "../../../../generated/prisma-client";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { CreateTopupParams, UsageTopupRepository } from "../../domain/repositories/usage-topup.repository";

const PRISMA_UNIQUE_CONSTRAINT_VIOLATION = "P2002";

@Injectable()
export class PrismaUsageTopupRepository implements UsageTopupRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createIfNotExists(params: CreateTopupParams): Promise<void> {
    try {
      await this.prisma.usageTopup.create({
        data: {
          id: randomUUID(),
          businessId: params.businessId,
          periodStart: params.periodStart,
          extraMessages: params.extraMessages,
          paddleTransactionId: params.paddleTransactionId,
        },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === PRISMA_UNIQUE_CONSTRAINT_VIOLATION) {
        return;
      }
      throw err;
    }
  }

  async sumExtraMessages(businessId: string, periodStart: Date): Promise<number> {
    const result = await this.prisma.usageTopup.aggregate({
      where: { businessId, periodStart },
      _sum: { extraMessages: true },
    });
    return result._sum.extraMessages ?? 0;
  }
}