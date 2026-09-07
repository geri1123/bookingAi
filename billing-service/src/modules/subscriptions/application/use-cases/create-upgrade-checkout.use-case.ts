import { Injectable, HttpStatus } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { UsageCounterRepository } from "../../domain/repositories/usage-counter.repository";
import { ProvisionFreeSubscriptionService } from "../services/provision-free-subscription.service";
import { PlanTier, PlanEntity, TIER_ORDER } from "../../domain/entities/plan.entity";
import { SubscriptionEntity } from "../../domain/entities/subscription.entity";
import { AppException } from "../../../../common/exceptions/app.exception";
import { SubscriptionErrorCode } from "../../domain/errors/subscription-error-codes.enum";

export interface UpgradeCheckoutResult {
  requiresCheckout: boolean;
  checkoutUrl: string | null;
  transactionId: string | null;
  message: string;
}

type ProrationMode = "prorated_immediately" | "full_immediately";

// Sa % e kuotes se mesazheve te planit AKTUAL (para upgrade) lejohet te jete
// konsumuar qe klienti te marre ende kredit te plote kohor nga Paddle.
// Mbi kete prag, upgrade-i faturon te plote (pa kredit) - sepse kostoja jone
// reale e AI-se per ate periudhe eshte tashme e konsumuar/paguar nga ana jone,
// dhe s'duam ta krediojme klientin per kohe qe teorikisht "s'ka perdorur"
// ndersa ka perdorur tashme vleren (mesazhet).
const PRORATION_USAGE_THRESHOLD = 0.7;

@Injectable()
export class CreateUpgradeCheckoutUseCase {
  constructor(
    private readonly appConfig: AppConfigService,
    private readonly planFindRepo: PlanFindRepository,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly usageCounterRepo: UsageCounterRepository,
    private readonly provisionFreeSubscription: ProvisionFreeSubscriptionService,
  ) {}

  async execute(businessId: string, targetTier: PlanTier): Promise<UpgradeCheckoutResult> {
    if (targetTier === PlanTier.FREE) {
      throw new AppException(
        SubscriptionErrorCode.CANNOT_CHECKOUT_FREE_PLAN,
        { field: "targetTier" },
        HttpStatus.BAD_REQUEST,
      );
    }

    const plan = await this.planFindRepo.findByTier(targetTier);
    if (!plan || !plan.paddlePriceId) {
      throw new AppException(
        SubscriptionErrorCode.PLAN_MISSING_PADDLE_PRICE_ID,
        { field: "targetTier", targetTier },
        HttpStatus.BAD_REQUEST,
      );
    }

    let subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      await this.provisionFreeSubscription.provision(businessId);
      subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    }
    if (!subscription) {
      throw new AppException(
        SubscriptionErrorCode.SUBSCRIPTION_NOT_FOUND,
        { field: "businessId" },
        HttpStatus.NOT_FOUND,
      );
    }

    const currentPlan = await this.planFindRepo.findById(subscription.planId);
    if (currentPlan?.tier === targetTier && subscription.paymentProvider === "paddle") {
      return {
        requiresCheckout: false,
        checkoutUrl: null,
        transactionId: null,
        message: `Biznesi eshte tashme ne planin ${targetTier} - asgje per te ndryshuar.`,
      };
    }

    if (currentPlan && this.isDowngrade(currentPlan.tier, targetTier)) {
      throw new AppException(
        SubscriptionErrorCode.DOWNGRADE_NOT_SUPPORTED,
        { field: "targetTier", currentTier: currentPlan.tier, targetTier },
        HttpStatus.BAD_REQUEST,
      );
    }

    if (subscription.paymentProvider === "paddle" && subscription.externalReference) {
      const prorationMode = await this.resolveProrationMode(subscription, currentPlan);

      await this.updateExistingPaddleSubscription(subscription.externalReference, plan.paddlePriceId, prorationMode);

      return {
        requiresCheckout: false,
        checkoutUrl: null,
        transactionId: null,
        message:
          prorationMode === "prorated_immediately"
            ? `Plani u ndryshua ne ${targetTier} - kredit i dhene per kohen e pashpenzuar te planit te vjeter.`
            : `Plani u ndryshua ne ${targetTier} - pa kredit, sepse plani i vjeter eshte konsumuar mbi ${Math.round(PRORATION_USAGE_THRESHOLD * 100)}%.`,
      };
    }

    const response = await fetch(`${this.appConfig.paddleApiBaseUrl}/transactions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.appConfig.paddleApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [{ price_id: plan.paddlePriceId, quantity: 1 }],
        custom_data: { businessId },
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new AppException(
        SubscriptionErrorCode.PADDLE_CHECKOUT_FAILED,
        { field: "_general", paddleError: errBody },
        HttpStatus.BAD_GATEWAY,
      );
    }

    const data = (await response.json()) as {
      data: { id: string; checkout: { url: string } };
    };

    return {
      requiresCheckout: true,
      checkoutUrl: data.data.checkout.url,
      transactionId: data.data.id,
      message: "Checkout u krijua - klienti duhet te paguaje.",
    };
  }

  private isDowngrade(currentTier: PlanTier, targetTier: PlanTier): boolean {
    return TIER_ORDER.indexOf(targetTier) < TIER_ORDER.indexOf(currentTier);
  }

  private async resolveProrationMode(
    subscription: SubscriptionEntity,
    currentPlan: PlanEntity | null,
  ): Promise<ProrationMode> {
    if (!currentPlan || currentPlan.isUnlimited || currentPlan.messageLimit === null) {
      return "prorated_immediately";
    }

    const usage = await this.usageCounterRepo.findByBusinessAndPeriod(
      subscription.businessId,
      subscription.currentPeriodStart,
    );
    const consumed = usage?.messageCount ?? 0;
    const percentUsed = consumed / currentPlan.messageLimit;

    return percentUsed < PRORATION_USAGE_THRESHOLD ? "prorated_immediately" : "full_immediately";
  }

  private async updateExistingPaddleSubscription(
    paddleSubscriptionId: string,
    newPriceId: string,
    prorationMode: ProrationMode,
  ): Promise<void> {
    const response = await fetch(
      `${this.appConfig.paddleApiBaseUrl}/subscriptions/${paddleSubscriptionId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${this.appConfig.paddleApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: [{ price_id: newPriceId, quantity: 1 }],
          proration_billing_mode: prorationMode,
        }),
      },
    );

    if (!response.ok) {
      const errBody = await response.text();
      throw new AppException(
        SubscriptionErrorCode.PADDLE_PLAN_CHANGE_FAILED,
        { field: "_general", paddleError: errBody },
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}