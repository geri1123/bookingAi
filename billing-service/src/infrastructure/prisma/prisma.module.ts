import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";
import { OutboxEventWriter } from "../../common/events/outbox-event-writer";
import { PrismaOutboxEventWriter } from "../persistence/outbox/prisma-outbox-event-writer";
import { JobLockService } from "../persistence/job-lock/job-lock.service";

@Global()
@Module({
  providers: [
    PrismaService,
    { provide: OutboxEventWriter, useClass: PrismaOutboxEventWriter },
    JobLockService,
  ],
  exports: [PrismaService, OutboxEventWriter, JobLockService],
})
export class PrismaModule {}