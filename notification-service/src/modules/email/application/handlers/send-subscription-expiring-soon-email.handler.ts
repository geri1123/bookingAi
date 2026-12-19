import { Injectable, Logger } from "@nestjs/common";
import { EmailSender } from "../../domain/services/email-sender";
import { AppConfigService } from "../../../../config/config.service";
import { SubscriptionExpiringSoonPayload } from "../../domain/types/email-job.types";
import { buildSubscriptionExpiringSoonEmailHtml } from "../templates/subscription-expiring-soon-email.template";

// "të hënën" - per fjalite "plani perfundon të hënën ...".
const SQ_WEEKDAYS_ON = ["të dielën", "të hënën", "të martën", "të mërkurën", "të enjten", "të premten", "të shtunën"];
const DAY_MS = 24 * 60 * 60 * 1000;

interface LocalParts {
  year: number;
  month: number;
  day: number;
  time: string;
}

function localParts(date: Date, timeZone: string): LocalParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  // Disa versione te Node japin "24" per mesnaten.
  const hour = get("hour") === "24" ? "00" : get("hour");
  return { year: Number(get("year")), month: Number(get("month")), day: Number(get("day")), time: `${hour}:${get("minute")}` };
}

function dateLabel(p: LocalParts): string {
  return `${String(p.day).padStart(2, "0")}.${String(p.month).padStart(2, "0")}.${p.year}`;
}

// "sot, në orën 14:30" / "nesër, të hënën 21.12.2026, në orën 14:30" / "pas 3 ditësh, të mërkurën 23.12.2026, në orën 14:30"
export function describeEnd(periodEndIso: string, timeZone: string, now: Date = new Date()): { endsAt: string; date: string } {
  const end = localParts(new Date(periodEndIso), timeZone);
  const today = localParts(now, timeZone);
  const daysLeft = Math.round(
    (Date.UTC(end.year, end.month - 1, end.day) - Date.UTC(today.year, today.month - 1, today.day)) / DAY_MS,
  );
  const weekday = SQ_WEEKDAYS_ON[new Date(Date.UTC(end.year, end.month - 1, end.day)).getUTCDay()];
  const date = dateLabel(end);

  if (daysLeft <= 0) return { endsAt: `sot, në orën ${end.time}`, date };
  const when = daysLeft === 1 ? "nesër" : `pas ${daysLeft} ditësh`;
  return { endsAt: `${when}, ${weekday} ${date}, në orën ${end.time}`, date };
}

@Injectable()
export class SendSubscriptionExpiringSoonEmailHandler {
  private readonly logger = new Logger(SendSubscriptionExpiringSoonEmailHandler.name);

  constructor(
    private readonly emailSender: EmailSender,
    private readonly config: AppConfigService,
  ) {}

  async handle(payload: SubscriptionExpiringSoonPayload): Promise<void> {
    if (!payload.ownerEmail) {
      this.logger.warn(`S'ka ownerEmail per biznesin ${payload.businessId} — email i anashkaluar.`);
      return;
    }

    // Email-i mund te dale me vonese (p.sh. Kafka/Redis ishin poshte): s'ka kuptim pas fundit te planit.
    if (new Date(payload.periodEnd).getTime() <= Date.now()) {
      this.logger.warn(`Plani i biznesit ${payload.businessId} ka perfunduar tashme — kujtesa u anashkalua.`);
      return;
    }

    const { endsAt, date } = describeEnd(payload.periodEnd, payload.businessTimezone ?? "UTC");

    const html = buildSubscriptionExpiringSoonEmailHtml({
      ownerFirstName: payload.ownerFirstName ?? "atje",
      businessName: payload.businessName ?? "biznesi juaj",
      planName: payload.planName,
      endsAt,
      billingUrl: `${this.config.clientBaseUrl}/dashboard/settings/billing`,
    });

    await this.emailSender.send({
      to: payload.ownerEmail,
      subject: `Plani ${payload.planName} përfundon më ${date} — ${payload.businessName ?? ""}`,
      html,
    });
  }
}