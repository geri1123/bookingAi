-- Inbox i qendrueshem per mesazhet hyrese nga webhook-et e Meta-s
-- (zevendeson idempotency-n e vjeter vetem-ne-Redis).

-- CreateEnum
CREATE TYPE "InboxStatus" AS ENUM ('PENDING', 'PROCESSING', 'PROCESSED', 'FAILED');

-- AlterTable
ALTER TABLE "messages" ADD COLUMN     "inbox_message_id" TEXT;

-- CreateTable
CREATE TABLE "inbound_webhook_messages" (
    "id" TEXT NOT NULL,
    "seq" BIGSERIAL NOT NULL,
    "channel" "CommunicationChannel" NOT NULL,
    "dedup_key" TEXT NOT NULL,
    "provider_id" TEXT,
    "receiving_account_id" TEXT NOT NULL,
    "sender_external_id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "status" "InboxStatus" NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "next_attempt_at" TIMESTAMP(3),
    "lock_token" TEXT,
    "locked_until" TIMESTAMP(3),
    "last_error" TEXT,
    "received_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processed_at" TIMESTAMP(3),

    CONSTRAINT "inbound_webhook_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "inbound_webhook_messages_dedup_key_key" ON "inbound_webhook_messages"("dedup_key");

-- CreateIndex
CREATE INDEX "inbound_webhook_messages_status_next_attempt_at_idx" ON "inbound_webhook_messages"("status", "next_attempt_at");

-- CreateIndex
CREATE INDEX "inbound_webhook_messages_received_at_idx" ON "inbound_webhook_messages"("received_at");

-- CreateIndex
CREATE INDEX "inbound_webhook_messages_seq_idx" ON "inbound_webhook_messages"("seq");

-- CreateIndex
CREATE UNIQUE INDEX "messages_inbox_message_id_direction_key" ON "messages"("inbox_message_id", "direction");