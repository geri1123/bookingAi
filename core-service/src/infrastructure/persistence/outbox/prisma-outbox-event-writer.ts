import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { OutboxEventWriter } from "../../../common/events/outbox-event-writer";
import { outboxSignal } from "../../../common/events/outbox-signal";
import { Prisma } from "@prisma/client";
import { TransactionContext } from "../../../common/domain/transaction-context";

@Injectable()
export class PrismaOutboxEventWriter implements OutboxEventWriter {
  constructor(private readonly prisma: PrismaService) {}

  async write(eventType: string, aggregateId: string, payload: unknown, tx?: TransactionContext): Promise<void> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    await client.kafkaEvent.create({
      data: { eventType, aggregateId, payload: payload as Prisma.InputJsonValue, status: "PENDING" },
    });

    // Zgjo relay-n: do ta kerkoje eventin disa here rresht, derisa transaction-i te behet commit.
    outboxSignal.notify();
  }
}