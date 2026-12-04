-- Mbrojtja perfundimtare kunder double booking: Postgres refuzon vete
-- dy rezervime aktive qe mbivendosen per te njejtin punonjes ose resource.
-- Kolonat jane TIMESTAMP(3) pa zone, prandaj perdoret tsrange.
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "reservations" ADD CONSTRAINT "reservations_no_overlap_employee"
  EXCLUDE USING gist ("employee_id" WITH =, tsrange("start_time", "end_time") WITH &&)
  WHERE ("employee_id" IS NOT NULL AND "status" <> 'CANCELLED');

ALTER TABLE "reservations" ADD CONSTRAINT "reservations_no_overlap_resource"
  EXCLUDE USING gist ("resource_id" WITH =, tsrange("start_time", "end_time") WITH &&)
  WHERE ("resource_id" IS NOT NULL AND "status" <> 'CANCELLED');