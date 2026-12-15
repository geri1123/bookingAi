import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { Prisma } from "../../../../generated/prisma-client";
import { AppConfigService } from "../../../../config/config.service";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { SubscriptionWriteRepository } from "../../domain/repositories/subscription-write.repository";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { UsageTopupRepository } from "../../domain/repositories/usage-topup.repository";
import { SubscriptionEntity } from "../../domain/entities/subscription.entity";
import { SubscriptionNotificationService } from "../services/subscription-notification.service";

export interface PaddleWebhookEventPayload {
  event_id: string;
  event_type: string;
  data: {
    id: string;
    subscription_id?: string;
    customer_id?: string;
    status?: string;
    items?: { price?: { id?: string } }[];
    billing_period?: { starts_at?: string; ends_at?: string };
    scheduled_change?: { action: string; effective_at?: string } | null;
    custom_data?: { businessId?: string; type?: string } | null;
  };
}

@Injectable()
export class HandlePaddleWebhookUseCase {
  private readonly logger = new Logger(HandlePaddleWebhookUseCase.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly appConfig: AppConfigService,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly subscriptionWriteRepo: SubscriptionWriteRepository,
    private readonly planFindRepo: PlanFindRepository,
    private readonly usageTopupRepo: UsageTopupRepository,
    private readonly notificationService: SubscriptionNotificationService,
  ) {}

  async execute(payload: PaddleWebhookEventPayload): Promise<void> {
    // 1) Shenoje event-in si "i marre". Nese ekziston (P2002), eshte dublikat -> anashkalohet.
    try {
      await this.prisma.paddleWebhookEvent.create({
        data: { id: payload.event_id, eventType: payload.event_type },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        this.logger.log(`Event ${payload.event_id} tashme i perpunuar (idempotent skip).`);
        return;
      }
      // Gabim tjeter (p.sh. DB s'pergjigjet): 500 -> Paddle e riprovon me vone.
      throw err;
    }

    // 2) Perpunoje. Nese deshton, fshi shenimin qe riprovimi i Paddle te mos anashkalohet.
    try {
      await this.process(payload);
    } catch (err) {
      await this.prisma.paddleWebhookEvent.delete({ where: { id: payload.event_id } }).catch((deleteErr) =>
        this.logger.error(
          `S'u fshi dot shenimi i event-it ${payload.event_id} pas deshtimit: ${deleteErr instanceof Error ? deleteErr.message : deleteErr}`,
        ),
      );
      throw err;
    }
  }

  private async process(payload: PaddleWebhookEventPayload): Promise<void> {
    if (payload.event_type === "transaction.completed" && payload.data.custom_data?.type === "topup") {
      await this.handleTopupCompleted(payload.data);
      return;
    }

    const subscriptionId = payload.data.subscription_id ?? payload.data.id;

    switch (payload.event_type) {
      case "subscription.created":
        await this.handleSubscriptionCreated(subscriptionId, payload.data);
        break;
      case "subscription.updated":
        await this.handleSubscriptionUpdated(subscriptionId, payload.data);
        break;
      case "subscription.canceled":
        await this.handleSubscriptionCanceled(subscriptionId);
        break;
      case "transaction.completed":
        await this.handleTransactionCompleted(subscriptionId, payload.data);
        break;
      case "transaction.payment_failed":
        await this.handlePaymentFailed(subscriptionId);
        break;
      default:
        this.logger.log(`Event i papertrajtuar: ${payload.event_type} (injorohet, jo gabim).`);
    }
  }

  private async withLockedSubscription(
    externalReference: string,
    mutate: (sub: SubscriptionEntity) => void,
  ): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const row = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM subscriptions WHERE external_reference = ${externalReference} FOR UPDATE
      `;
      if (row.length === 0) {
        this.logger.warn(`S'u gjet subscription per externalReference=${externalReference}`);
        return;
      }

      const subscription = await this.subscriptionFindRepo.findByExternalReference(externalReference);
      if (!subscription) return;

      mutate(subscription);
      await this.subscriptionWriteRepo.update(subscription, tx);
    });
  }

  private async handleSubscriptionCreated(
    paddleSubscriptionId: string,
    data: PaddleWebhookEventPayload["data"],
  ): Promise<void> {
    const businessId = data.custom_data?.businessId;
    if (!businessId) {
      this.logger.error(`subscription.created pa custom_data.businessId (paddleId=${paddleSubscriptionId})`);
      return;
    }

    const subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      this.logger.error(`S'u gjet subscription lokale per businessId=${businessId}`);
      return;
    }

    const priceId = data.items?.[0]?.price?.id;
    const plan = priceId ? await this.planFindRepo.findByPaddlePriceId(priceId) : null;
    if (!plan) {
      this.logger.error(`S'u gjet plan lokal per Paddle price_id=${priceId}`);
      return;
    }

    const periodStart = data.billing_period?.starts_at ? new Date(data.billing_period.starts_at) : new Date();
    const periodEnd = data.billing_period?.ends_at
      ? new Date(data.billing_period.ends_at)
      : new Date(periodStart.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);

    subscription.changePlan(plan.id, periodStart, periodEnd, true);
    subscription.setPaymentReference("paddle", paddleSubscriptionId);
    // Ndryshimi i abonimit dhe eventi i email-it ruhen bashke. Me pare ruheshin vecmas: nese
    // procesi rrezohej mes tyre, webhook-u ngelte "i perpunuar" dhe email-i s'dilte kurre.
    await this.prisma.$transaction(async (tx) => {
      await this.subscriptionWriteRepo.update(subscription, tx);
      await this.notificationService.notifySubscriptionCreated(businessId, plan.name, plan.messageLimit, tx);
    }, { timeout: 15_000 }); // brenda ka edhe nje thirrje HTTP te core-service (kontakti i biznesit)
  }

  private async handleSubscriptionUpdated(
    paddleSubscriptionId: string,
    data: PaddleWebhookEventPayload["data"],
  ): Promise<void> {
    const priceId = data.items?.[0]?.price?.id;
    const plan = priceId ? await this.planFindRepo.findByPaddlePriceId(priceId) : null;
    if (!plan) return;

    await this.withLockedSubscription(paddleSubscriptionId, (sub) => {
      const periodStart = data.billing_period?.starts_at ? new Date(data.billing_period.starts_at) : new Date();
      const periodEnd = data.billing_period?.ends_at
        ? new Date(data.billing_period.ends_at)
        : new Date(periodStart.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
      const autoRenew = !data.scheduled_change;
      sub.changePlan(plan.id, periodStart, periodEnd, autoRenew);
    });
  }

  private async handleSubscriptionCanceled(paddleSubscriptionId: string): Promise<void> {
    await this.withLockedSubscription(paddleSubscriptionId, (sub) => sub.cancel());
  }

  private async handleTransactionCompleted(
    paddleSubscriptionId: string,
    data: PaddleWebhookEventPayload["data"],
  ): Promise<void> {
    await this.withLockedSubscription(paddleSubscriptionId, (sub) => {
      const periodStart = data.billing_period?.starts_at ? new Date(data.billing_period.starts_at) : new Date();
      const periodEnd =
        data.billing_period?.ends_at ??
        new Date(periodStart.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
      sub.renew(periodStart, new Date(periodEnd));
    });
  }

  private async handlePaymentFailed(paddleSubscriptionId: string): Promise<void> {
    await this.withLockedSubscription(paddleSubscriptionId, (sub) => sub.markPastDue());
  }

  private async handleTopupCompleted(data: PaddleWebhookEventPayload["data"]): Promise<void> {
    const businessId = data.custom_data?.businessId;
    const transactionId = data.id;
    const priceId = data.items?.[0]?.price?.id;

    if (!businessId) {
      this.logger.error(`transaction.completed (topup) pa custom_data.businessId (txnId=${transactionId})`);
      return;
    }

    if (priceId !== this.appConfig.topupPriceId) {
      this.logger.error(
        `transaction.completed (topup) me price_id te papritur (${priceId}), s'kredituar (txnId=${transactionId})`,
      );
      return;
    }

    const subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      this.logger.error(`Topup per businessId=${businessId} - s'u gjet subscription lokale`);
      return;
    }

    await this.usageTopupRepo.createIfNotExists({
      businessId,
      periodStart: subscription.currentPeriodStart,
      extraMessages: this.appConfig.topupMessageCount,
      paddleTransactionId: transactionId,
    });

    this.logger.log(`Topup i kredituar: businessId=${businessId}, +${this.appConfig.topupMessageCount} mesazhe`);
  }
}