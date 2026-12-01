import {
  BadRequestException, Body, Controller, Get, Headers, HttpCode, HttpStatus,
  Post, Query, RawBodyRequest, Req,
} from "@nestjs/common";
import { Request } from "express";
import { Public } from "@bookingai/auth";
import { AppConfigService } from "../../../../config/config.service";
import { MetaWebhookSignatureVerifier } from "../../infrastructure/security/meta-webhook-signature.verifier";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { InboundMessageDraft } from "../../domain/entities/inbound-message";
import { InboundMessageInboxRepository } from "../../domain/repositories/inbound-message-inbox.repository";
import { InboxWorkerService } from "../../application/inbox/inbox-worker.service";

interface WhatsappMessage {
  id: string;
  from: string;
  type: string;
  text?: { body: string };
}

interface WhatsappWebhookPayload {
  object?: string;
  entry?: Array<{
    id: string;
    changes?: Array<{
      field: string;
      value?: {
        metadata?: { phone_number_id?: string };
        messages?: WhatsappMessage[];
      };
    }>;
  }>;
}

@Public()
@Controller("webhooks/whatsapp")
export class WhatsappWebhookController {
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

  /**
   * Webhook-u vetem e ruan mesazhin ne inbox (Postgres) dhe kthen 200. Perpunimi (AI +
   * pergjigjja) behet nga InboxWorkerService, me riprovime.
   *
   * Nese ruajtja deshton (p.sh. DB s'eshte gati), kthehet 500 — keshtu Meta e ridergon
   * webhook-un me vone dhe mesazhi s'humbet. Ridergimet e te njejtit mesazh injorohen
   * falë dedupKey unik.
   */
  @Post()
  @HttpCode(HttpStatus.OK)
  async receive(
    @Req() req: RawBodyRequest<Request>,
    @Headers("x-hub-signature-256") signature: string | undefined,
    @Body() payload: WhatsappWebhookPayload,
  ): Promise<{ success: true }> {
    this.signatureVerifier.verify(signature, req.rawBody);

    const drafts = extractWhatsappMessages(payload);
    if (drafts.length > 0) {
      await this.inbox.enqueue(drafts);
      this.inboxWorker.wake();
    }
    return { success: true };
  }
}

export function extractWhatsappMessages(payload: WhatsappWebhookPayload): InboundMessageDraft[] {
  if (payload?.object !== "whatsapp_business_account") return [];

  const drafts: InboundMessageDraft[] = [];
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      if (change.field !== "messages") continue;

      const phoneNumberId = change.value?.metadata?.phone_number_id;
      if (!phoneNumberId) continue;

      for (const message of change.value?.messages ?? []) {
        if (message.type !== "text" || !message.text?.body || !message.id || !message.from) continue;
        drafts.push({
          channel: ChannelType.WHATSAPP,
          dedupKey: `${ChannelType.WHATSAPP}:${message.id}`,
          providerId: message.id,
          receivingAccountId: phoneNumberId,
          senderExternalId: message.from,
          text: message.text.body,
        });
      }
    }
  }
  return drafts;
}