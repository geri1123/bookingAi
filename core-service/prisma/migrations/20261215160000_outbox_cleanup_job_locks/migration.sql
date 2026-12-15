-- Lock per cron job-et: vetem nje instance e ekzekuton job-in ne te njejten kohe.
CREATE TABLE "job_locks" (
    "name" TEXT NOT NULL,
    "locked_until" TIMESTAMP(3) NOT NULL,
    "locked_by" TEXT NOT NULL,
    CONSTRAINT "job_locks_pkey" PRIMARY KEY ("name")
);

-- Cleanup-i kerkon "status = 'PUBLISHED' AND published_at < X": ky indeks e ben te shpejte.
-- KUJDES: ne nje tabele te madhe ne prodhim, CREATE INDEX bllokon shkrimet ne kafka_events
-- derisa te mbaroje. Ne ate rast krijoje me dore me CONCURRENTLY (jashte Prisma) dhe
-- shenoje kete migrim si te aplikuar me: prisma migrate resolve --applied <emri>
CREATE INDEX "idx_kafka_events_status_published_at" ON "kafka_events"("status", "published_at");

-- I teperte: indeksi (status, created_at) e mbulon tashme kerkimin vetem me status.
DROP INDEX IF EXISTS "idx_kafka_events_status";