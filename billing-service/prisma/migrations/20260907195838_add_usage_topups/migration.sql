-- CreateTable
CREATE TABLE "usage_topups" (
    "id" TEXT NOT NULL,
    "business_id" TEXT NOT NULL,
    "period_start" TIMESTAMP(3) NOT NULL,
    "extra_messages" INTEGER NOT NULL,
    "paddle_transaction_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usage_topups_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usage_topups_paddle_transaction_id_key" ON "usage_topups"("paddle_transaction_id");

-- CreateIndex
CREATE INDEX "usage_topups_business_id_period_start_idx" ON "usage_topups"("business_id", "period_start");
