import {
  BadRequestException, Body, Controller, Get, Headers, HttpCode, HttpStatus,
  Logger, Post, Query, RawBodyRequest, Req,
} from "@nestjs/common";
import { Request } from "express";
import { createHash } from "crypto";
import { Public } from "@bookingai/auth";
import { AppConfigService } from "../../../../config/config.service";
import { MetaWebhookSignatureVerifier } from "../../infrastructure/security/meta-webhook-signature.verifier";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { InboundMessageDraft } from "../../domain/entities/inbound-message";
import { InboundMessageInboxRepository } from "../../domain/repositories/inbound-message-inbox.repository";
import { InboxWorkerService } from "../../application/inbox/inbox-worker.service";

interface MetaMessagingEvent {
  sender: { id: string };
  recipient: { id: string };
  timestamp?: number;
  message?: { mid?: string; text?: string; is_echo?: boolean };
}

interface MetaMessagingWebhookPayload {
  object?: "page" | "instagram";
  entry?: Array<{
    id: string;
    messaging?: MetaMessagingEvent[];
  }>;
}

@Public()
@Controller("webhooks/meta")
export class MetaMessagingWebhookController {
  private readonly logger = new Logger(MetaMessagingWebhookController.name);

  constructor(
    private readonly appConfig: AppConfigService,
    private readonly signatureVerifier: MetaWebhookSignatureVerifier,
    private readonly inbox: InboundMessageInboxRepository,
    private readonly inboxWorker: InboxWorkerService,
  ) {}

  @Get()
  verify(
    @Query("hub.mode") mode: string,
    @Query("hub.verify_token") verifyToken: string,
    @Query("hub.challenge") challenge: string,
  ): string {
    if (mode === "subscribe" && verifyToken === this.appConfig.metaWebhookVerifyToken) return challenge;
    throw new BadRequestException("Verifikim i pavlefshem.");
  }

  /** Shih WhatsappWebhookController.receive — i njejti model: ruaj ne inbox, kthe 200, perpuno me vone. */
  @Post()
  @HttpCode(HttpStatus.OK)
  async receive(
    @Req() req: RawBodyRequest<Request>,
    @Headers("x-hub-signature-256") signature: string | undefined,
    @Body() payload: MetaMessagingWebhookPayload,
  ): Promise<{ success: true }> {
    this.signatureVerifier.verify(signature, req.rawBody);

    const drafts = extractMetaMessagingMessages(payload, (event) =>
      this.logger.warn(
        `Mesazh Meta pa 'mid' (sender=${event.sender?.id}) — perdoret celes deduplikimi nga timestamp + teksti.`,
      ),
    );
    if (drafts.length > 0) {
      await this.inbox.enqueue(drafts);
      this.inboxWorker.wake();
    }
    return { success: true };
  }
}

export function extractMetaMessagingMessages(
  payload: MetaMessagingWebhookPayload,
  onMissingMid?: (event: MetaMessagingEvent) => void,
): InboundMessageDraft[] {
  if (payload?.object !== "page" && payload?.object !== "instagram") return [];
  const channel = payload.object === "instagram" ? ChannelType.INSTAGRAM : ChannelType.MESSENGER;

  const drafts: InboundMessageDraft[] = [];
  for (const entry of payload.entry ?? []) {
    for (const event of entry.messaging ?? []) {
      const text = event.message?.text;
      if (!text || event.message?.is_echo || !event.sender?.id || !event.recipient?.id) continue;

      const mid = event.message?.mid;
      let dedupKey: string;
      if (mid) {
        dedupKey = `${channel}:${mid}`;
      } else {
        // Rast i rralle: pa mid. Celesi del nga fusha qe Meta i dergon njesoj ne cdo ridergim.
        onMissingMid?.(event);
        const fingerprint = createHash("sha256")
          .update([event.sender.id, event.recipient.id, String(event.timestamp ?? ""), text].join("\u0000"))
          .digest("hex");
        dedupKey = `${channel}:nomid:${fingerprint}`;
      }

      drafts.push({
        channel,
        dedupKey,
        providerId: mid ?? null,
        receivingAccountId: event.recipient.id,
        senderExternalId: event.sender.id,
        text,
      });
    }
  }
  return drafts;
}