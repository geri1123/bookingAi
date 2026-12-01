import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { InboundMessageDraft, InboxMessage } from "../../domain/entities/inbound-message";
import {
  ClaimedInboxBatch,
  InboundMessageInboxRepository,
} from "../../domain/repositories/inbound-message-inbox.repository";

interface RawInboxRow {
  id: string;
  channel: string;
  dedup_key: string;
  provider_id: string | null;
  receiving_account_id: string;
  sender_external_id: string;
  text: string;
  attempts: number;
  seq: bigint | number | string;
}

// Gabimet ruhen te shkurtuara qe tabela te mos fryhet.
const MAX_ERROR_LENGTH = 2000;

@Injectable()
export class PrismaInboundMessageInboxRepository implements InboundMessageInboxRepository {
  constructor(private readonly prisma: PrismaService) {}

  async enqueue(drafts: InboundMessageDraft[]): Promise<number> {
    if (drafts.length === 0) return 0;

    // ON CONFLICT (dedup_key) DO NOTHING -> mesazhi qe Meta e ridergon s'shtohet dy here.
    const result = await this.prisma.inboundWebhookMessage.createMany({
      data: drafts.map((d) => ({
        channel: d.channel,
        dedupKey: d.dedupKey,
        providerId: d.providerId,
        receivingAccountId: d.receivingAccountId,
        senderExternalId: d.senderExternalId,
        text: d.text,
      })),
      skipDuplicates: true,
    });
    return result.count;
  }

  async claimBatch(limit: number, leaseMs: number): Promise<ClaimedInboxBatch> {
    const token = randomUUID();
    if (limit <= 0) return { token, messages: [] };

    // FOR UPDATE SKIP LOCKED: disa instanca te sherbimit mund te punojne paralelisht pa
    // marre te njejtin mesazh. Te gjitha kohet llogariten me oren e DB-se ne UTC (Prisma i
    // ruan DateTime-t ne UTC), qe te mos varen nga ora e serverit te aplikacionit.
    const rows = await this.prisma.$queryRaw<RawInboxRow[]>`
      UPDATE "inbound_webhook_messages" AS m
      SET "status" = 'PROCESSING',
          "lock_token" = ${token},
          "locked_until" = timezone('utc', now()) + (${leaseMs} * interval '1 millisecond'),
          "attempts" = m."attempts" + 1
      WHERE m."id" IN (
        SELECT "id" FROM "inbound_webhook_messages"
        WHERE ("status" = 'PENDING' AND ("next_attempt_at" IS NULL OR "next_attempt_at" <= timezone('utc', now())))
           OR ("status" = 'PROCESSING' AND "locked_until" < timezone('utc', now()))
        ORDER BY "seq" ASC
        LIMIT ${limit}
        FOR UPDATE SKIP LOCKED
      )
      RETURNING m."id", m."channel"::text AS "channel", m."dedup_key", m."provider_id",
                m."receiving_account_id", m."sender_external_id", m."text", m."attempts", m."seq"
    `;

    // RETURNING s'garanton renditjen; mesazhet e se njejtes bisede duhet te shkojne me radhe.
    const ordered = [...rows].sort((a, b) => (BigInt(a.seq) < BigInt(b.seq) ? -1 : BigInt(a.seq) > BigInt(b.seq) ? 1 : 0));

    const messages: InboxMessage[] = ordered.map((r) => ({
      id: r.id,
      channel: r.channel as ChannelType,
      dedupKey: r.dedup_key,
      providerId: r.provider_id,
      receivingAccountId: r.receiving_account_id,
      senderExternalId: r.sender_external_id,
      text: r.text,
      attempts: Number(r.attempts),
    }));

    return { token, messages };
  }

  async renewLeases(ids: string[], token: string, leaseMs: number): Promise<number> {
    if (ids.length === 0) return 0;
    return this.prisma.$executeRaw`
      UPDATE "inbound_webhook_messages"
      SET "locked_until" = timezone('utc', now()) + (${leaseMs} * interval '1 millisecond')
      WHERE "id" = ANY(${ids}::text[]) AND "lock_token" = ${token} AND "status" = 'PROCESSING'
    `;
  }

  async markProcessed(id: string, token: string): Promise<boolean> {
    const count = await this.prisma.$executeRaw`
      UPDATE "inbound_webhook_messages"
      SET "status" = 'PROCESSED', "processed_at" = timezone('utc', now()), "lock_token" = NULL,
          "locked_until" = NULL, "last_error" = NULL
      WHERE "id" = ${id} AND "lock_token" = ${token}
    `;
    return count > 0;
  }

  async scheduleRetry(id: string, token: string, error: string, delayMs: number): Promise<boolean> {
    const count = await this.prisma.$executeRaw`
      UPDATE "inbound_webhook_messages"
      SET "status" = 'PENDING', "next_attempt_at" = timezone('utc', now()) + (${delayMs} * interval '1 millisecond'),
          "lock_token" = NULL, "locked_until" = NULL, "last_error" = ${truncate(error)}
      WHERE "id" = ${id} AND "lock_token" = ${token}
    `;
    return count > 0;
  }

  async markFailed(id: string, token: string, error: string): Promise<boolean> {
    const count = await this.prisma.$executeRaw`
      UPDATE "inbound_webhook_messages"
      SET "status" = 'FAILED', "lock_token" = NULL, "locked_until" = NULL, "last_error" = ${truncate(error)}
      WHERE "id" = ${id} AND "lock_token" = ${token}
    `;
    return count > 0;
  }

  async deleteFinishedBefore(processedBefore: Date, failedBefore: Date): Promise<number> {
    const [processed, failed] = await Promise.all([
      this.prisma.inboundWebhookMessage.deleteMany({
        where: { status: "PROCESSED", processedAt: { lt: processedBefore } },
      }),
      this.prisma.inboundWebhookMessage.deleteMany({
        where: { status: "FAILED", receivedAt: { lt: failedBefore } },
      }),
    ]);
    return processed.count + failed.count;
  }
}

function truncate(text: string): string {
  return text.length > MAX_ERROR_LENGTH ? `${text.slice(0, MAX_ERROR_LENGTH)}…` : text;
}