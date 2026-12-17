const WEEKDAY_TO_NUMBER: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function toHHMM(d: Date, timeZone: string): string {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
 
  return formatter.format(d);
}

export function dayOfWeekOf(d: Date, timeZone: string): number {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).format(d);

  return WEEKDAY_TO_NUMBER[weekday]; // 0=diel ... 6=shtune, njesoj si Schedule.day
}


export function isValidTimeZone(timeZone: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone });
    return true;
  } catch {
    return false;
  }
}

// Sa ms eshte ora lokale e timeZone-it perpara UTC-se ne ate moment (p.sh. +3600000 per UTC+1).
// Llogaritet me Intl.formatToParts, prandaj NUK varet nga timezone-i i serverit.
function timeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value);
  const wallClockAsUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return wallClockAsUtc - date.getTime();
}

// "2026-12-17" + "09:00" ne Europe/Tirane -> 2026-12-17T08:00:00Z.
// Versioni i meparshem perdorte toLocaleString + new Date(...), qe e lexon oren ne
// timezone-in e SERVERIT: jepte rezultat te sakte vetem kur serveri ishte ne UTC
// (ne nje kompjuter ne Shqiperi dilte 1 ore gabim).
export function zonedTimeToUtc(dateStr: string, hhmm: string, timeZone: string): Date {
  const naiveUtc = new Date(`${dateStr}T${hhmm}:00.000Z`);
  const firstGuess = naiveUtc.getTime() - timeZoneOffsetMs(naiveUtc, timeZone);
  // Hapi i dyte rregullon ditet kur ndryshon ora verore/dimerore (offset-i ndryshon brenda dites).
  return new Date(naiveUtc.getTime() - timeZoneOffsetMs(new Date(firstGuess), timeZone));
}

// Data lokale "YYYY-MM-DD" e nje momenti, ne timezone-in e dhene (p.sh. te biznesit).
export function localDateInZone(d: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

// Fillimi dhe fundi i nje dite lokale (ne timezone-in e biznesit), te kthyera ne UTC.
// P.sh. "2026-12-17" ne Europe/Tirane -> 2026-12-16T23:00Z ... 2026-12-17T22:59:59.999Z
export function zonedDayRange(dateStr: string, timeZone: string): { start: Date; end: Date } {
  const start = zonedTimeToUtc(dateStr, "00:00", timeZone);
  const next = new Date(`${dateStr}T12:00:00.000Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const nextStart = zonedTimeToUtc(next.toISOString().slice(0, 10), "00:00", timeZone);
  return { start, end: new Date(nextStart.getTime() - 1) };
}