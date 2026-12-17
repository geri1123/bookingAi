import { CoreServiceError } from "../../infrastructure/http/core-service.client";

// Kur nje vegel deshton, modeli merr KODIN e gabimit dhe nje udhezim te shkurter si t'i pergjigjet
// klientit — qe t'i thote arsyen e VERTETE ("s'ka dhoma te lira per ato data") dhe nje zgjidhje,
// jo "problem teknik". "Dikush nga stafi do t'ju kontaktoje" vetem per gabime vertet te papritura.
const HINTS: Record<string, string> = {
  RESERVATION_SLOT_TAKEN:
    "Ora ose vendi (dhoma/tavolina/punonjesi) s'eshte me i lire. Kontrollo perseri disponueshmerine dhe propozoji klientit alternativa REALE (ore, date ose dhome tjeter).",
  RESERVATION_START_TIME_IN_PAST: "Ora e kerkuar ka kaluar. Kerkoji klientit nje ore ne te ardhmen.",
  RESERVATION_OUTSIDE_WORKING_HOURS:
    "Punonjesi s'punon ne ate ore. Kontrollo oraret e lira dhe propozo nje ore brenda orarit.",
  RESERVATION_PARTY_SIZE_EXCEEDS_CAPACITY:
    "Dhoma s'i nxe kaq persona (shiko 'details.capacity'). Ndaji personat ne me shume dhoma: nje 'create_reservation' per cdo dhome, me partySize sa nxe ajo dhome.",
  RESERVATION_TOO_MANY_ACTIVE:
    "Klienti ka arritur numrin maksimal te rezervimeve aktive online. Shpjegoja me miresi dhe thuaj qe per rezervime te tjera mund te kontaktoje direkt biznesin.",
  RESERVATION_TOO_MANY_UNITS_PER_BOOKING:
    "U arrit numri maksimal i dhomave/vendeve per nje rezervim online (shiko 'details.max'). Thuaji klientit sa u rezervuan dhe qe per me shume duhet te kontaktoje direkt biznesin.",
  RESERVATION_SERVICE_SELECTION_REQUIRED:
    "Biznesi ka disa sherbime: pyet klientin cilin do dhe dergo serviceId-ne e sakte.",
  RESERVATION_SERVICE_NOT_FOUND: "serviceId s'eshte i sakte: perdor nje ID nga lista e sherbimeve te biznesit.",
  RESERVATION_DURATION_REQUIRED:
    "Ky sherbim s'ka kohezgjatje fikse: dergo edhe endTime (pyet klientin sa do te zgjase).",
  RESERVATION_INVALID_TIME_RANGE: "Mbarimi duhet te jete pas fillimit: kontrollo startTime dhe endTime.",
  EMPLOYEE_NOT_FOUND: "employeeId s'eshte i sakte: riprovo pa employeeId, sistemi e zgjedh vete punonjesin e lire.",
  RESOURCE_NOT_FOUND: "resourceId s'eshte i sakte: riprovo pa resourceId, sistemi e zgjedh vete dhomen/tavolinen e lire.",
  RESERVATION_NOT_FOUND: "Rezervimi s'u gjet per kete numer telefoni: kontrollo me 'find_customer_reservations'.",
  RESERVATION_ALREADY_CANCELLED: "Ky rezervim eshte anuluar tashme.",
  RESERVATION_ALREADY_COMPLETED: "Ky rezervim ka perfunduar, s'mund te ndryshohet.",
  RESERVATION_SAME_TIME_AS_CURRENT: "Ora e re eshte e njejte me ate aktuale: pyet klientin per oren e re.",
  VALIDATION_FAILED:
    "Disa te dhena jane te pavlefshme (shiko 'fields'). P.sh. telefoni duhet te kete 6-15 shifra, emri te pakten 2 shkronja. Kerkoji klientit t'i korrigjoje.",
  REJECTED: "Sistemi e refuzoi kerkesen. Shpjegoji klientit shkurt dhe propozo nje alternative.",
  UNKNOWN: "Gabim teknik i papritur. Thuaji klientit qe dikush nga stafi do ta kontaktoje.",
};

export interface ToolErrorResult {
  success: false;
  code: string;
  hint: string;
  fields?: Record<string, string>;
  details?: Record<string, unknown>;
}

interface CoreErrorBody {
  code?: string;
  errors?: Record<string, { code?: string; params?: Record<string, unknown> }[]>;
}

export function describeToolError(err: unknown): ToolErrorResult {
  if (!(err instanceof CoreServiceError) || !err.body || typeof err.body !== "object") {
    return { success: false, code: "UNKNOWN", hint: HINTS.UNKNOWN };
  }

  const body = err.body as CoreErrorBody;
  const fields: Record<string, string> = {};
  let details: Record<string, unknown> | undefined;

  for (const [field, list] of Object.entries(body.errors ?? {})) {
    const first = list?.[0];
    if (!first?.code) continue;
    if (field !== "_general") fields[field] = first.code;
    if (!details && first.params && Object.keys(first.params).length > 0) details = first.params;
  }

  const code = body.code ?? Object.values(fields)[0] ?? (err.status >= 500 ? "UNKNOWN" : "REJECTED");
  const hint = HINTS[code] ?? (err.status >= 500 ? HINTS.UNKNOWN : HINTS.REJECTED);

  return {
    success: false,
    code,
    hint,
    ...(Object.keys(fields).length > 0 ? { fields } : {}),
    ...(details ? { details } : {}),
  };
}