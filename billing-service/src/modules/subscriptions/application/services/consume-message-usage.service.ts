import { Injectable } from "@nestjs/common";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { SubscriptionWriteRepository } from "../../domain/repositories/subscription-write.repository";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { PlanTier } from "../../domain/entities/plan.entity";
import { UsageCounterRepository } from "../../domain/repositories/usage-counter.repository";
import { UsageTopupRepository } from "../../domain/repositories/usage-topup.repository";
import { AiAccessReason } from "../../domain/services/subscription-access-policy";
import { SubscriptionNotificationService } from "./subscription-notification.service";
import { ProvisionFreeSubscriptionService } from "./provision-free-subscription.service";

export interface ConsumeMessageResult {
  allowed: boolean;
  reason: AiAccessReason;
  messageCount: number;
  messageLimit: number | null;
}

@Injectable()
export class ConsumeMessageUsageService {
  constructor(
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly subscriptionWriteRepo: SubscriptionWriteRepository,
    private readonly planFindRepo: PlanFindRepository,
    private readonly usageCounterRepo: UsageCounterRepository,
    private readonly usageTopupRepo: UsageTopupRepository,
    private readonly subscriptionNotification: SubscriptionNotificationService,
    private readonly provisionFreeSubscription: ProvisionFreeSubscriptionService,
  ) {}

  async consume(businessId: string): Promise<ConsumeMessageResult> {
    let subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      await this.provisionFreeSubscription.provision(businessId);
      subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    }
    if (!subscription) {
      return { allowed: false, reason: "NO_SUBSCRIPTION", messageCount: 0, messageLimit: null };
    }

    const plan = await this.planFindRepo.findById(subscription.planId);
    const baseLimit = plan?.messageLimit ?? null;
    const topupExtra = baseLimit !== null
      ? await this.usageTopupRepo.sumExtraMessages(businessId, subscription.currentPeriodStart)
      : 0;
    const limit = baseLimit !== null ? baseLimit + topupExtra : null;

    if (!subscription.isCurrentlyValid()) {
      if (plan?.tier === PlanTier.FREE) {
        const now = new Date();
        subscription.renew(now, new Date(now.getTime() + plan.durationDays * 24 * 60 * 60 * 1000));
        await this.subscriptionWriteRepo.update(subscription);
      } else {
        const usage = await this.usageCounterRepo.findByBusinessAndPeriod(businessId, subscription.currentPeriodStart);
        await this.subscriptionNotification.notifyExpiredOnce(businessId);
        return { allowed: false, reason: "EXPIRED", messageCount: usage?.messageCount ?? 0, messageLimit: limit };
      }
    }

    const result = await this.usageCounterRepo.incrementIfAllowed({
      businessId,
      periodStart: subscription.currentPeriodStart,
      periodEnd: subscription.currentPeriodEnd,
      messageLimit: limit,
    });

    if (!result.allowed) {
      await this.subscriptionNotification.notifyLimitReachedOnce(
        businessId,
        subscription.currentPeriodStart,
        result.messageCount,
        limit,
      );
    }

    return {
      allowed: result.allowed,
      reason: result.allowed ? "OK" : "MESSAGE_LIMIT_REACHED",
      messageCount: result.messageCount,
      messageLimit: limit,
    };
  }
}