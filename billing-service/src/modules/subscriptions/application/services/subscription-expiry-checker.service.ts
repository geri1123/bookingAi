import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { SubscriptionWriteRepository } from "../../domain/repositories/subscription-write.repository";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { PlanTier } from "../../domain/entities/plan.entity";
import { SubscriptionStatus } from "../../domain/entities/subscription.entity";
import { SubscriptionNotificationService } from "./subscription-notification.service";

// I sigurt me disa instanca te billing-service njekohesisht:
// - cdo abonim perpunohet brenda nje transaction-i, me rreshtin e kyçur (FOR UPDATE SKIP LOCKED);
//   nese nje instance tjeter po e perpunon, kjo e anashkalon;
// - pas kyçjes kontrollohet perseri gjendja (mund ta kete rinovuar nje webhook i Paddle
//   ose nje instance tjeter), qe te mos e skadojme nje abonim te sapo-paguar;
// - ndryshimi i abonimit dhe eventi i email-it ruhen ne te njejtin transaction.
@Injectable()
export class SubscriptionExpiryCheckerService {
  private readonly logger = new Logger(SubscriptionExpiryCheckerService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly subscriptionWriteRepo: SubscriptionWriteRepository,
    private readonly planFindRepo: PlanFindRepository,
    private readonly subscriptionNotification: SubscriptionNotificationService,
  ) {}

  @Cron(CronExpression.EVERY_30_MINUTES)
  async checkExpiredSubscriptions(): Promise<void> {
    const now = new Date();
    const candidates = await this.subscriptionFindRepo.findActiveExpiringBefore(now);
    if (candidates.length === 0) return;

    for (const candidate of candidates) {
      try {
        await this.processSubscription(candidate.id, now);
      } catch (err) {
        this.logger.error(`Deshtoi per ${candidate.businessId}: ${err instanceof Error ? err.message : err}`);
      }
    }
  }

  private async processSubscription(subscriptionId: string, now: Date): Promise<void> {
    await this.prisma.$transaction(
      async (tx) => {
        const subscription = await this.subscriptionFindRepo.lockById(subscriptionId, tx);
        if (!subscription) return; 

        // Kontrollo perseri pasi u kyç: mund te jete rinovuar ndermjet kohes.
        if (subscription.status !== SubscriptionStatus.ACTIVE || subscription.currentPeriodEnd >= now) {
          return;
        }

        const plan = await this.planFindRepo.findById(subscription.planId);

        if (plan?.tier === PlanTier.FREE) {
          const newPeriodEnd = new Date(now.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
          subscription.renew(now, newPeriodEnd);
          await this.subscriptionWriteRepo.update(subscription, tx);
          this.logger.log(`Plani FREE u rinovua automatikisht per biznesin ${subscription.businessId}`);
          return;
        }

        if (!subscription.autoRenew) {
          const freePlan = await this.planFindRepo.findByTier(PlanTier.FREE);
          if (freePlan) {
            const newPeriodEnd = new Date(now.getTime() + freePlan.durationDays * 24 * 60 * 60 * 1000);
           
            subscription.changePlan(freePlan.id, now, newPeriodEnd, false);
           
            subscription.clearPaymentReference();
            await this.subscriptionWriteRepo.update(subscription, tx);
            await this.subscriptionNotification.notifyDowngradedToFree(subscription.businessId, tx);
            this.logger.log(`Biznesi ${subscription.businessId} u kthye ne FREE pas anulimit.`);
            return;
          }
        }

        // ACTIVE por s'u rinovua (pagesa deshtoi / Paddle s'dergoi
        // transaction.completed ne kohe) - EXPIRED real, jo downgrade i qete.
        subscription.markExpired();
        await this.subscriptionWriteRepo.update(subscription, tx);
        await this.subscriptionNotification.notifyExpiredOnce(subscription.businessId, tx);
      },
      { maxWait: 10_000, timeout: 20_000 },
    );
  }
}