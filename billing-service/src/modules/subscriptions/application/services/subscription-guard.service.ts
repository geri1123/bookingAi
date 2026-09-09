import { Injectable } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { UsageCounterRepository } from "../../domain/repositories/usage-counter.repository";
import { UsageTopupRepository } from "../../domain/repositories/usage-topup.repository";
import { SubscriptionAccessPolicy, AiAccessResult } from "../../domain/services/subscription-access-policy";
import { ProvisionFreeSubscriptionService } from "./provision-free-subscription.service";

@Injectable()
export class SubscriptionGuardService {
  constructor(
    private readonly appConfig: AppConfigService,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly planFindRepo: PlanFindRepository,
    private readonly usageCounterRepo: UsageCounterRepository,
    private readonly usageTopupRepo: UsageTopupRepository,
    private readonly provisionFreeSubscription: ProvisionFreeSubscriptionService,
  ) {}

  async checkAiAccess(businessId: string): Promise<AiAccessResult> {
    let subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      // Vetprovizionim - shiko komentin identik te CreateUpgradeCheckoutUseCase.
      await this.provisionFreeSubscription.provision(businessId);
      subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    }
    if (!subscription) {
      return {
        allowed: false,
        reason: "NO_SUBSCRIPTION",
        messageCount: 0,
        messageLimit: null,
        autoRenew: null,
        currentPeriodEnd: null,
        planTier: null,
        planName: null,
        topupMessageCount: this.appConfig.topupMessageCount,
        topupPriceCents: this.appConfig.topupPriceCents,
      };
    }

    const [plan, usage] = await Promise.all([
      this.planFindRepo.findById(subscription.planId),
      this.usageCounterRepo.findByBusinessAndPeriod(businessId, subscription.currentPeriodStart),
    ]);

    const topupExtra =
      plan?.messageLimit != null
        ? await this.usageTopupRepo.sumExtraMessages(businessId, subscription.currentPeriodStart)
        : 0;

    return SubscriptionAccessPolicy.evaluate(
      subscription,
      plan,
      usage,
      topupExtra,
      this.appConfig.topupMessageCount,
      this.appConfig.topupPriceCents,
    );
  }
}