import { ResourceType } from "../../../resources/domain/entities/resource.entity";

// Sa tavolina bashkohen me se shumti per nje rezervim (p.sh. 6 × 4 vende = 24 veta).
// Per grupe me te medha, restoranti e organizon vete (AI-ja i thote klientit te kontaktoje).
export const MAX_TABLES_PER_RESERVATION = 6;
// Sa dhoma me se shumti ne nje rezervim (hotel). Njesoj si MAX_UNITS_PER_BOOKING.
export const MAX_ROOMS_PER_RESERVATION = 5;

export interface FreeResource {
  id: string;
  name: string;
  type: ResourceType;
  capacity: number;
  serviceId: string | null;
}

export type ResourcePick =
  | { ok: true; resources: FreeResource[]; seats: number }
  | { ok: false; reason: "NO_FREE_RESOURCE" | "PARTY_TOO_LARGE" };

export interface PickParams {
  partySize?: number;
  serviceId?: string;
  // Hotel: sa dhoma do klienti (p.sh. 2 dhoma per 2 çifte). Pa te: sa me pak dhoma qe i nxene.
  rooms?: number;
  maxTables?: number;
  maxRooms?: number;
  // Per testet: zevendeson Math.random.
  random?: () => number;
}

type LinkRank = (r: FreeResource) => number;

const byName = (a: FreeResource, b: FreeResource) => a.name.localeCompare(b.name, undefined, { numeric: true });

// Zgjedh vendet e lira per nje rezervim:
//  1) nje vend i vetem qe e nxe grupin — me i vogli qe e nxe (s'humbet tavolina 8-veshe per 2 veta);
//     ato te lidhura me sherbimin para te pergjithshmeve; mes te barabartave, rastesisht (ngarkese e shperndare);
//  2) nese asnje s'e nxe grupin: bashkon tavolina (restorant) ose disa dhoma (hotel) — sa me PAK,
//     dhe me ato me pak vende bosh (p.sh. 16 veta me tavolina 4-vendeshe → 4 tavolina);
//  3) hotel me `rooms` (klienti do p.sh. 2 dhoma): saktesisht aq dhoma qe i nxene te gjithe.
export function pickResourcesForParty(free: FreeResource[], params: PickParams = {}): ResourcePick {
  const { partySize, serviceId, rooms } = params;
  const maxTables = params.maxTables ?? MAX_TABLES_PER_RESERVATION;
  const maxRooms = params.maxRooms ?? MAX_ROOMS_PER_RESERVATION;
  const random = params.random ?? Math.random;

  // Vendet pa sherbim vlejne per cdo sherbim; te tjerat vetem per sherbimin e tyre.
  const candidates = free.filter((r) => !serviceId || r.serviceId === null || r.serviceId === serviceId);
  if (candidates.length === 0) return { ok: false, reason: "NO_FREE_RESOURCE" };

  const linkRank: LinkRank = (r) => (serviceId && r.serviceId === serviceId ? 0 : 1);
  const freeRooms = candidates.filter((r) => r.type === ResourceType.ROOM);

  // Numri i dhomave i kerkuar shprehimisht (vlen vetem kur biznesi ka dhoma).
  if (rooms && rooms > 1 && freeRooms.length > 0) {
    if (rooms > maxRooms) return { ok: false, reason: "PARTY_TOO_LARGE" };
    return combine(freeRooms, partySize ?? 0, { exactCount: rooms }, linkRank);
  }

  const withNoise = candidates.map((r) => ({ r, noise: random() }));
  const single = (pool: typeof withNoise, compare: (a: FreeResource, b: FreeResource) => number) =>
    pool.sort((a, b) => linkRank(a.r) - linkRank(b.r) || compare(a.r, b.r) || a.noise - b.noise)[0].r;

  if (!partySize) {
    const r = single(withNoise, () => 0);
    return { ok: true, resources: [r], seats: r.capacity };
  }

  const fitting = withNoise.filter((x) => x.r.capacity >= partySize);
  if (fitting.length > 0) {
    const r = single(fitting, (a, b) => a.capacity - b.capacity);
    return { ok: true, resources: [r], seats: r.capacity };
  }

  // Klienti do vetem 1 dhome, por asnje s'i nxe te gjithe.
  if (rooms === 1) return { ok: false, reason: "NO_FREE_RESOURCE" };

  const tables = candidates.filter((r) => r.type === ResourceType.TABLE);
  if (tables.length > 0) return combine(tables, partySize, { maxCount: maxTables }, linkRank);
  if (freeRooms.length > 0) return combine(freeRooms, partySize, { maxCount: maxRooms }, linkRank);

  // Vende te tjera (OTHER/CHAIR) s'bashkohen: si me pare, merret me i madhi.
  const r = single(withNoise, (a, b) => b.capacity - a.capacity);
  return { ok: true, resources: [r], seats: r.capacity };
}

// Bashkon disa vende te te njejtit lloj: me `exactCount` saktesisht aq, perndryshe sa me pak
// (deri ne maxCount). Mes kombinimeve me ate numer, ai me me pak vende bosh. Renditja vendos
// barazimet: te lidhurat me sherbimin, pastaj sipas emrit (Tavolina 1, 2, 3...).
function combine(
  pool: FreeResource[],
  partySize: number,
  limit: { exactCount: number } | { maxCount: number },
  linkRank: LinkRank,
): ResourcePick {
  const bySizeDesc = [...pool].sort((a, b) => b.capacity - a.capacity);

  let count: number;
  if ("exactCount" in limit) {
    count = limit.exactCount;
    if (pool.length < count) return { ok: false, reason: "NO_FREE_RESOURCE" };
  } else {
    const totalSeats = pool.reduce((sum, t) => sum + t.capacity, 0);
    if (totalSeats < partySize) return { ok: false, reason: "NO_FREE_RESOURCE" };
    // Numri minimal: marrim me te mediat derisa te mjaftojne.
    count = 0;
    let seats = 0;
    while (seats < partySize) seats += bySizeDesc[count++].capacity;
    if (count > limit.maxCount) return { ok: false, reason: "PARTY_TOO_LARGE" };
  }

  const maxSum = bySizeDesc.slice(0, count).reduce((sum, t) => sum + t.capacity, 0);
  // Edhe me `count` vendet me te medha s'i nxene te gjithe.
  if (maxSum < partySize) return { ok: false, reason: "NO_FREE_RESOURCE" };

  const ordered = [...pool].sort((a, b) => linkRank(a) - linkRank(b) || byName(a, b));
  // best[j][s] = indekset e j vendeve qe japin s vende (zgjidhja e pare e gjetur).
  const best: (number[] | null)[][] = Array.from({ length: count + 1 }, () => Array<number[] | null>(maxSum + 1).fill(null));
  best[0][0] = [];

  ordered.forEach((resource, index) => {
    for (let j = Math.min(count, index + 1); j >= 1; j--) {
      for (let s = maxSum; s >= resource.capacity; s--) {
        const prev = best[j - 1][s - resource.capacity];
        if (prev && !best[j][s]) best[j][s] = [...prev, index];
      }
    }
  });

  for (let s = partySize; s <= maxSum; s++) {
    const picked = best[count][s];
    if (picked) {
      return { ok: true, resources: picked.map((i) => ordered[i]).sort(byName), seats: s };
    }
  }
  // S'duhet te ndodhe (maxSum >= partySize), por per siguri:
  return { ok: false, reason: "NO_FREE_RESOURCE" };
}