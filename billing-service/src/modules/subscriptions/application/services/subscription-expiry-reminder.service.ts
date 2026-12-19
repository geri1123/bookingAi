import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { AppConfigService } from "../../../../config/config.service";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { SubscriptionNotificationService } from "./subscription-notification.service";

const DAY_MS = 24 * 60 * 60 * 1000;

// Dergon email-in "plani juaj perfundon me ..." disa dite para fundit te periudhes,
// VETEM per abonime me pagese qe s'do te rinovohen (autoRenew=false). Pas fundit te periudhes
// SubscriptionExpiryCheckerService e kalon biznesin ne FREE.
// - 1 email per periudhe (expiry_reminder_sent_for = current_period_end);
// - i sigurt me disa instanca: shenimi behet me nje UPDATE te vetem me kushte;
// - nese biznesi e rindez rinovimin para dergimit, s'dergohet asgje.
@Injectable()
export class SubscriptionExpiryReminderService {
  private readonly logger = new Logger(SubscriptionExpiryReminderService.name);

  constructor(
    private readonly appConfig: AppConfigService,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly subscriptionNotification: SubscriptionNotificationService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async sendExpiryReminders(now: Date = new Date()): Promise<number> {
    const until = new Date(now.getTime() + this.appConfig.expiryReminderDays * DAY_MS);
    const candidates = await this.subscriptionFindRepo.findEndingSoonWithoutReminder(now, until);

    let sent = 0;
    for (const candidate of candidates) {
      try {
        const sentNow = await this.subscriptionNotification.notifyEndingSoonOnce({
          subscriptionId: candidate.id,
          businessId: candidate.businessId,
          planName: candidate.planName,
          periodEnd: candidate.currentPeriodEnd,
        });
        if (sentNow) sent++;
      } catch (err) {
        // Provohet perseri ne oren e ardhshme.
        this.logger.error(`Kujtesa deshtoi per ${candidate.businessId}: ${err instanceof Error ? err.message : err}`);
      }
    }
    if (sent > 0) this.logger.log(`U derguan ${sent} kujtesa "plani perfundon se shpejti".`);
    return sent;
  }
}