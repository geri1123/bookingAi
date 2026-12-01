import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { LogMessageParams, MessageLogRepository } from "../../domain/repositories/message-log.repository";

@Injectable()
export class PrismaMessageLogRepository implements MessageLogRepository {
  constructor(private readonly prisma: PrismaService) {}

  async logInbound(params: LogMessageParams): Promise<void> {
    await this.write(params, "INBOUND");
  }

  async logOutbound(params: LogMessageParams): Promise<void> {
    await this.write(params, "OUTBOUND");
  }

  async hasOutboundReply(inboxMessageId: string): Promise<boolean> {
    const row = await this.prisma.message.findFirst({
      where: { inboxMessageId, direction: "OUTBOUND" },
      select: { id: true },
    });
    return row !== null;
  }

  private async write(params: LogMessageParams, direction: "INBOUND" | "OUTBOUND"): Promise<void> {
    // Unique (inbox_message_id, direction) + skipDuplicates -> nje riprovim s'krijon rresht te dyte.
    await this.prisma.message.createMany({
      data: [
        {
          businessId: params.businessId,
          channel: params.channel,
          externalId: params.externalId,
          content: params.content,
          direction,
          providerId: params.providerId ?? null,
          inboxMessageId: params.inboxMessageId,
        },
      ],
      skipDuplicates: true,
    });
  }
}