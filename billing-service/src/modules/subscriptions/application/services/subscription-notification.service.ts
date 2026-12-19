import { Injectable, Logger } from "@nestjs/common";
import { Prisma } from "../../../../generated/prisma-client";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { SubscriptionWriteRepository } from "../../domain/repositories/subscription-write.repository";
import { UsageCounterRepository } from "../../domain/repositories/usage-counter.repository";
import { OutboxEventWriter } from "../../../../common/events/outbox-event-writer";
import { EventName } from "../../../../common/events/event-name.enum";
import { TransactionContext } from "../../../../common/domain/transaction-context";
import { CoreServiceClient } from "../../infrastructure/http/core-service.client";



@Injectable()
export class SubscriptionNotificationService {
  private readonly logger = new Logger(SubscriptionNotificationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly subscriptionWriteRepo: SubscriptionWriteRepository,
    private readonly usageCounterRepo: UsageCounterRepository,
    private readonly outboxWriter: OutboxEventWriter,
    private readonly coreServiceClient: CoreServiceClient,
  ) {}

  async notifyLimitReachedOnce(
    businessId: string,
    periodStart: Date,
    messageCount: number,
    messageLimit: number | null,
    tx?: TransactionContext,
  ) {
    await this.inTransaction(tx, async (t) => {
      const isFirstTime = await this.usageCounterRepo.markLimitNotifiedIfFirstTime(businessId, periodStart, t);
      if (!isFirstTime) return;
      const contact = await this.coreServiceClient.getBusinessContact(businessId);
      await this.outboxWriter.write(
        EventName.SUBSCRIPTION_MESSAGE_LIMIT_REACHED,
        businessId,
        {
          businessId,
          businessName: contact?.businessName ?? null,
          ownerEmail: contact?.ownerEmail ?? null,
          ownerFirstName: contact?.ownerFirstName ?? null,
          messageCount,
          messageLimit,
        },
        t,
      );
    });
  }

  async notifyExpiredOnce(businessId: string, tx?: TransactionContext) {
    await this.inTransaction(tx, async (t) => {
      const isFirstTime = await this.subscriptionWriteRepo.markExpiredNotifiedIfFirstTime(businessId, t);
      if (!isFirstTime) return;
      const contact = await this.coreServiceClient.getBusinessContact(businessId);
      await this.outboxWriter.write(
        EventName.SUBSCRIPTION_EXPIRED,
        businessId,
        {
          businessId,
          businessName: contact?.businessName ?? null,
          ownerEmail: contact?.ownerEmail ?? null,
          ownerFirstName: contact?.ownerFirstName ?? null,
        },
        t,
      );
    });
  }

  // Email-i "plani perfundon se shpejti" kur rinovimi automatik eshte i fikur: 1 here per periudhe.
  // Shenimi dhe eventi ruhen ne te njejtin transaction: nese core-service s'pergjigjet, asgje
  // s'ruhet dhe provohet perseri ne xhirimin e ardhshem te cron-it.
  async notifyEndingSoonOnce(
    params: { subscriptionId: string; businessId: string; planName: string; periodEnd: Date },
    tx?: TransactionContext,
  ): Promise<boolean> {
    let sent = false;
    await this.inTransaction(tx, async (t) => {
      const isFirstTime = await this.subscriptionWriteRepo.markExpiryReminderSentIfFirstTime(
        params.subscriptionId,
        params.periodEnd,
        t,
      );
      if (!isFirstTime) return;
      const contact = await this.coreServiceClient.getBusinessContact(params.businessId);
      await this.outboxWriter.write(
        EventName.SUBSCRIPTION_EXPIRING_SOON,
        params.businessId,
        {
          businessId: params.businessId,
          businessName: contact?.businessName ?? null,
          ownerEmail: contact?.ownerEmail ?? null,
          ownerFirstName: contact?.ownerFirstName ?? null,
          planName: params.planName,
          periodEnd: params.periodEnd.toISOString(),
          businessTimezone: contact?.timezone ?? null,
        },
        t,
      );
      sent = true;
    });
    // true = u dergua tani; false = ishte derguar me pare ose s'duhet me.
    return sent;
  }

  // Jep `tx` qe eventi te ruhet ne te njejtin transaction me ndryshimin e abonimit.
  async notifySubscriptionCreated(
    businessId: string,
    planName: string,
    messageLimit: number | null,
    tx?: TransactionContext,
  ) {
    const contact = await this.coreServiceClient.getBusinessContact(businessId);
    await this.outboxWriter.write(
      EventName.SUBSCRIPTION_CREATED,
      businessId,
      {
        businessId,
        businessName: contact?.businessName ?? null,
        ownerEmail: contact?.ownerEmail ?? null,
        ownerFirstName: contact?.ownerFirstName ?? null,
        planName,
        messageLimit,
      },
      tx,
    );
  }

  // Thirret nga SubscriptionExpiryCheckerService kur nje biznes qe kishte
  // anuluar (autoRenew=false) bie automatikisht ne planin FREE.
  // Duhet thirrur brenda te njejtit transaction me ndryshimin e abonimit (tx),
  // qe ndryshimi dhe email-i te ndodhin bashke.
  async notifyDowngradedToFree(businessId: string, tx?: TransactionContext) {
    await this.inTransaction(tx, async (t) => {
      const contact = await this.coreServiceClient.getBusinessContact(businessId);
      await this.outboxWriter.write(
        EventName.SUBSCRIPTION_CANCELED,
        businessId,
        {
          businessId,
          businessName: contact?.businessName ?? null,
          ownerEmail: contact?.ownerEmail ?? null,
          ownerFirstName: contact?.ownerFirstName ?? null,
        },
        t,
      );
    });
  }

  private async inTransaction(
    tx: TransactionContext | undefined,
    work: (tx: TransactionContext) => Promise<void>,
  ): Promise<void> {
    if (tx) {
      await work(tx);
      return;
    }
    await this.prisma.$transaction((t: Prisma.TransactionClient) => work(t), { timeout: 15_000 });
  }
}