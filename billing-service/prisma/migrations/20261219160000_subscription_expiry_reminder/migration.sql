-- Per cilin fund periudhe (current_period_end) u dergua email-i "plani perfundon se shpejti".
-- Krahasohet me current_period_end: kur periudha ndryshon (rinovim, plan i ri, anulim i ri)
-- kujtesa mund te dergohet perseri per periudhen e re, pa e pastruar kete kolone.
ALTER TABLE "subscriptions" ADD COLUMN "expiry_reminder_sent_for" TIMESTAMP(3);