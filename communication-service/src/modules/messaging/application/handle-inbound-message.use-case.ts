import { Injectable, Logger } from "@nestjs/common";
import { CoreServiceClient } from "../infrastructure/http/core-service.client";
import { AiServiceClient } from "../infrastructure/http/ai-service.client";
import { MetaMessagingClient } from "../infrastructure/http/meta-messaging.client";
import { MessageLogRepository } from "../domain/repositories/message-log.repository";
import { InboxMessage } from "../domain/entities/inbound-message";

/**
 * Perpunon NJE mesazh hyres nga inbox-i. Thirret nga InboxWorkerService dhe mund te
 * thirret disa here per te njejtin mesazh (riprovime), prandaj cdo hap eshte idempotent:
 *
 *  1. lookup i kanalit           — vetem lexim
 *  2. regjistrimi i mesazhit     — unique (inbox_message_id, direction), s'dyfishohet
 *  3. pergjigjja e AI            — ai-service e mban mend sipas messageId (s'e riperpunon)
 *  4. dergimi te Meta            — anashkalohet nese pergjigjja eshte regjistruar si e derguar
 *  5. regjistrimi i pergjigjes   — unique (inbox_message_id, direction)
 *
 * Nese hedh gabim, worker-i e riprovon me vone (backoff). Mbetet vetem nje dritare shume e
 * vogel per dergim te dyfishte: kur Meta e pranon mesazhin por procesi bie para hapit 5.
 */
@Injectable()
export class HandleInboundMessageUseCase {
  private readonly logger = new Logger(HandleInboundMessageUseCase.name);

  constructor(
    private readonly coreServiceClient: CoreServiceClient,
    private readonly aiServiceClient: AiServiceClient,
    private readonly metaMessagingClient: MetaMessagingClient,
    private readonly messageLogRepo: MessageLogRepository,
  ) {}

  async execute(message: InboxMessage): Promise<void> {
    const lookup = await this.coreServiceClient.lookupChannel(message.channel, message.receivingAccountId);
    if (!lookup) {
      this.logger.warn(`S'u gjet lidhje per ${message.channel}/${message.receivingAccountId} - injorohet.`);
      return;
    }

    await this.messageLogRepo.logInbound({
      inboxMessageId: message.id,
      businessId: lookup.businessId,
      channel: message.channel,
      externalId: message.senderExternalId,
      content: message.text,
      providerId: message.providerId,
    });

    if (!lookup.isActive || !lookup.aiEnabled || !lookup.businessIsActive) return;

    if (await this.messageLogRepo.hasOutboundReply(message.id)) {
      this.logger.log(`Pergjigjja per mesazhin ${message.dedupKey} eshte derguar tashme — anashkalohet.`);
      return;
    }

    let replyText: string;
    try {
      replyText = await this.aiServiceClient.handleIncomingMessage({
        businessId: lookup.businessId,
        customerExternalId: message.senderExternalId,
        channel: message.channel,
        text: message.text,
        messageId: message.dedupKey,
      });
    } catch (err) {
      this.logger.error(`ai-service deshtoi per biznesin ${lookup.businessId}: ${err instanceof Error ? err.message : err}`);
      throw err;
    }

    if (!replyText || !lookup.accessToken) return;

    let providerMessageId: string | null;
    try {
      providerMessageId = await this.metaMessagingClient.sendMessage({
        channel: message.channel,
        senderAccountId: message.receivingAccountId,
        recipientExternalId: message.senderExternalId,
        text: replyText,
        accessToken: lookup.accessToken,
      });
    } catch (err) {
      this.logger.error(`Dergimi i pergjigjes deshtoi per biznesin ${lookup.businessId}: ${err instanceof Error ? err.message : err}`);
      throw err;
    }

    await this.messageLogRepo.logOutbound({
      inboxMessageId: message.id,
      businessId: lookup.businessId,
      channel: message.channel,
      externalId: message.senderExternalId,
      content: replyText,
      providerId: providerMessageId,
    });
  }
}