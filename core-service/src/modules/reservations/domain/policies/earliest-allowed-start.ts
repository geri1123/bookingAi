import { ServicePricingUnit } from "../../../services/domain/entities/service.entity";
import { localDateInZone, zonedDayRange } from "../../../../common/utils/time";

// Stafi mund ta regjistroje nje rezervim deri 24 ore pasi ka filluar (p.sh. walk-in i shenuar me vone).
export const STAFF_BACKDATE_LIMIT_MS = 24 * 60 * 60 * 1000;

// Per hotelin "dita" s'nderrohet ne mesnate por ne mengjes: kush mberrin ne 01:00
// po ze naten qe ka filluar (naten e djeshme), si ne cdo hotel.
export const HOTEL_DAY_ROLLOVER_HOUR = 6;

export interface EarliestAllowedStartParams {
  pricingUnit: ServicePricingUnit | null | undefined;
  // Timezone-i i biznesit: "sot" eshte dita e hotelit, jo e serverit.
  timeZone: string;
  createdByStaff?: boolean;
  now?: Date;
}

function localHour(d: Date, timeZone: string): number {
  return Number(new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(d));
}

function previousDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// "Sot" per hotelin: para ores 06:00 eshte ende dita e djeshme (nata qe ka filluar).
function hotelToday(now: Date, timeZone: string): string {
  const today = localDateInZone(now, timeZone);
  return localHour(now, timeZone) < HOTEL_DAY_ROLLOVER_HOUR ? previousDate(today) : today;
}

// Momenti me i hershem qe lejohet si fillim i nje rezervimi (krijim ose zhvendosje).
//  - Zakonisht: tani (s'pranohet asnje ore e kaluar).
//  - Hotel (PER_NIGHT): rezervimi matet me net, jo me ore. Check-in-i i sotem (AI-ja e dergon
//    me oren 14:00 kur klienti s'thote ore) pranohet gjate GJITHE dites: klienti qe shkruan ne
//    18:00 "a keni dhome per sonte?" eshte rast normal. Pas mesnate dhe para 06:00 pranohet
//    edhe check-in-i i djeshem: klienti qe mberrin ne 01:00 po ze naten qe ka filluar.
//  - Stafi nga dashboard-i: deri 24 ore mbrapa.
// Merret me i hershmi nga rregullat qe vlejne.
export function earliestAllowedStart(params: EarliestAllowedStartParams): Date {
  const now = params.now ?? new Date();
  const candidates = [now.getTime()];

  if (params.createdByStaff) {
    candidates.push(now.getTime() - STAFF_BACKDATE_LIMIT_MS);
  }

  if (params.pricingUnit === ServicePricingUnit.PER_NIGHT) {
    candidates.push(zonedDayRange(hotelToday(now, params.timeZone), params.timeZone).start.getTime());
  }

  return new Date(Math.min(...candidates));
}