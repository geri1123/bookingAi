-- Nje rezervim mund te kete DISA tavolina/dhoma (p.sh. grup prej 16 vetash qe bashkon 4 tavolina).
-- reservations.resource_id mbetet tavolina "kryesore"; kjo tabele mban TE GJITHA (perfshire kryesoren).

CREATE TABLE "reservation_resources" (
    "reservation_id" TEXT NOT NULL,
    "resource_id" TEXT NOT NULL,
    -- Kopje e oreve/statusit te rezervimit (i mbajne te sinkronizuara trigger-at me poshte),
    -- qe Postgres te mund ta ndaloje vete te njejten tavoline ne dy rezervime njekohesisht.
    "start_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "end_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "reservation_resources_pkey" PRIMARY KEY ("reservation_id", "resource_id")
);

CREATE INDEX "idx_reservation_resources_resource_id" ON "reservation_resources"("resource_id");

ALTER TABLE "reservation_resources" ADD CONSTRAINT "reservation_resources_reservation_id_fkey"
  FOREIGN KEY ("reservation_id") REFERENCES "reservations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "reservation_resources" ADD CONSTRAINT "reservation_resources_resource_id_fkey"
  FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Rezervimet ekzistuese: tavolina/dhoma e tyre kalon edhe ne tabelen e re.
INSERT INTO "reservation_resources" ("reservation_id", "resource_id", "start_time", "end_time", "active")
SELECT "id", "resource_id", "start_time", "end_time", "status" <> 'CANCELLED'
FROM "reservations"
WHERE "resource_id" IS NOT NULL;

-- Kur shtohet nje tavoline ne rezervim, oret dhe statusi merren nga vete rezervimi.
CREATE FUNCTION "reservation_resources_fill"() RETURNS trigger AS $$
BEGIN
  SELECT r."start_time", r."end_time", r."status" <> 'CANCELLED'
    INTO NEW."start_time", NEW."end_time", NEW."active"
    FROM "reservations" r
   WHERE r."id" = NEW."reservation_id";
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "reservation_resources_fill"
  BEFORE INSERT ON "reservation_resources"
  FOR EACH ROW EXECUTE FUNCTION "reservation_resources_fill"();

-- Rezervimi -> tavolinat e tij:
--  * tavolina kryesore (resource_id) shtohet/nderrohet vete ne tabelen e re;
--  * kur zhvendoset ose anulohet rezervimi, oret/statusi i te gjitha tavolinave ndjekin rezervimin.
CREATE FUNCTION "reservations_sync_resources"() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'UPDATE' AND OLD."resource_id" IS NOT NULL AND OLD."resource_id" IS DISTINCT FROM NEW."resource_id" THEN
    DELETE FROM "reservation_resources"
     WHERE "reservation_id" = NEW."id" AND "resource_id" = OLD."resource_id";
  END IF;

  IF NEW."resource_id" IS NOT NULL THEN
    INSERT INTO "reservation_resources" ("reservation_id", "resource_id")
    VALUES (NEW."id", NEW."resource_id")
    ON CONFLICT ("reservation_id", "resource_id") DO NOTHING;
  END IF;

  IF TG_OP = 'UPDATE' THEN
    UPDATE "reservation_resources"
       SET "start_time" = NEW."start_time",
           "end_time" = NEW."end_time",
           "active" = NEW."status" <> 'CANCELLED'
     WHERE "reservation_id" = NEW."id";
  END IF;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "reservations_sync_resources"
  AFTER INSERT OR UPDATE OF "resource_id", "start_time", "end_time", "status" ON "reservations"
  FOR EACH ROW EXECUTE FUNCTION "reservations_sync_resources"();

-- Mbrojtja perfundimtare kunder double booking per CDO tavoline te rezervimit (jo vetem kryesoren).
ALTER TABLE "reservation_resources" ADD CONSTRAINT "reservation_resources_no_overlap"
  EXCLUDE USING gist ("resource_id" WITH =, tsrange("start_time", "end_time") WITH &&)
  WHERE ("active");