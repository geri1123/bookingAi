-- Lock per cron job-et: vetem nje instance e ekzekuton job-in ne te njejten kohe.
CREATE TABLE "job_locks" (
    "name" TEXT NOT NULL,
    "locked_until" TIMESTAMP(3) NOT NULL,
    "locked_by" TEXT NOT NULL,
    CONSTRAINT "job_locks_pkey" PRIMARY KEY ("name")
);


CREATE INDEX "idx_kafka_events_status_published_at" ON "kafka_events"("status", "published_at");

-- I teperte: indeksi (status, created_at) e mbulon tashme kerkimin vetem me status.
DROP INDEX IF EXISTS "idx_kafka_events_status";