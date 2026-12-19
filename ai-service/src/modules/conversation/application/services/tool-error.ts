import { CoreServiceError } from "../../infrastructure/http/core-service.client";

// Kur nje vegel deshton, modeli merr KODIN e gabimit dhe nje udhezim te shkurter si t'i pergjigjet
// klientit — qe t'i thote arsyen e VERTETE ("s'ka dhoma te lira per ato data") dhe nje zgjidhje,
// si nje recepsionist i vertete, jo "problem teknik" apo "sistemi...". "Dikush nga ekipi do t'ju
// kontaktoje" vetem per gabime vertet te papritura. Udhezimet jane per modelin, s'i lexon klienti.
const HINTS: Record<string, string> = {
  RESERVATION_SLOT_TAKEN:
    "Ajo ore/dhome/tavoline sapo eshte zene. Kontrollo perseri cfare eshte e lire dhe propozoji klientit natyrshem 1-2 alternativa reale (p.sh. 'Ajo ore sapo u zu, por kemi te lire ne 15:30 ose 16:00 — cila ju pershtatet?').",
  RESERVATION_START_TIME_IN_PAST:
    "Ajo ore ka kaluar. Pyete klientin me miresi per nje ore tjeter (p.sh. 'Ajo ore ka kaluar tashme — a ju pershtatet me vone sot ose neser?').",
  RESERVATION_OUTSIDE_WORKING_HOURS:
    "Ne ate ore punonjesi s'punon. Kontrollo oraret e lira dhe propozo nje ore tjeter (p.sh. 'Ne ate ore s'jemi ne pune, por kemi te lire ne ...').",
  RESERVATION_PARTY_SIZE_EXCEEDS_CAPACITY:
    "Dhoma/dhomat e zgjedhura s'i nxene kaq persona (shiko 'details.capacity'). Provo prape PA resourceId, me partySize = te gjithe personat (dhe rooms nese klienti do nje numer te caktuar dhomash): dhomat caktohen automatikisht ne te njejtin rezervim. Nese duhen me shume dhoma se sa priste klienti, konfirmoje me pare (p.sh. 'Dhomat tona jane per 2 persona, keshtu qe per 4 veta ju rezervojme 2 dhoma — ju pershtatet?').",
  RESERVATION_PARTY_TOO_LARGE:
    "Grupi eshte me i madh se sa mund te rezervojme ketu (me shume tavolina se 'details.maxTables' ose me shume dhoma se 'details.maxRooms'). MOS provo ore te tjera dhe MOS e ndaj grupin ne disa rezervime: thuaji klientit me miresi qe per grupe kaq te medha te na kontaktoje direkt, qe ta organizojme vete (p.sh. 'Per nje grup kaq te madh ju lutem na kontaktoni direkt, qe t'jua pergatisim vendin si duhet.').",
  RESERVATION_TOO_MANY_ACTIVE:
    "Klienti ka arritur numrin maksimal te rezervimeve qe mund te bejme ketu. Thuaji me miresi qe per rezervime te tjera mund te na kontaktoje direkt.",
  RESERVATION_TOO_MANY_UNITS_PER_BOOKING:
    "S'mund te rezervojme me shume se 'details.max' dhoma/vende per te njejtat data ketu. Thuaji klientit natyrshem sa mund te rezervojme dhe qe per me shume mund te na kontaktoje direkt.",
  RESERVATION_SERVICE_SELECTION_REQUIRED:
    "Duhet te dime cilin sherbim do klienti. Pyete natyrshem (p.sh. 'Per cilin sherbim e doni rezervimin: ...?') dhe dergo serviceId-ne e sakte.",
  RESERVATION_SERVICE_NOT_FOUND:
    "serviceId ishte i gabuar: perdor nje ID nga lista e sherbimeve dhe provo prape, pa ia permendur klientit.",
  RESERVATION_DURATION_REQUIRED:
    "Per kete sherbim duhet te dime sa do te zgjase. Pyete klientin (p.sh. 'Sa kohe ju duhet afersisht?') dhe dergo edhe endTime.",
  RESERVATION_INVALID_TIME_RANGE:
    "Ora e mbarimit doli para fillimit: rregullo startTime/endTime dhe provo prape, ose sqaro oret me klientin.",
  EMPLOYEE_NOT_FOUND:
    "employeeId ishte i gabuar: provo prape pa employeeId (punonjesi i lire caktohet automatikisht), pa ia permendur klientit.",
  RESOURCE_NOT_FOUND:
    "resourceId ishte i gabuar: provo prape pa resourceId (dhoma/tavolina e lire caktohet automatikisht), pa ia permendur klientit.",
  RESERVATION_NOT_FOUND:
    "S'gjetem rezervim me kete numer. Kontrollo me 'find_customer_reservations' dhe, nese s'ka, thuaji klientit natyrshem qe s'po e gjejme rezervimin me kete numer.",
  RESERVATION_ALREADY_CANCELLED: "Ky rezervim eshte anuluar tashme: thuaja klientit natyrshem.",
  RESERVATION_ALREADY_COMPLETED: "Ky rezervim ka perfunduar tashme, s'mund te ndryshohet: thuaja klientit natyrshem.",
  RESERVATION_SAME_TIME_AS_CURRENT: "Ora e re eshte e njejta me ate qe ka: pyete klientin per oren qe do.",
  VALIDATION_FAILED:
    "Disa te dhena s'jane te sakta (shiko 'fields'), p.sh. numri i telefonit duhet 6-15 shifra ose emri mungon. Kerkoja klientit natyrshem (p.sh. 'Me konfirmoni ju lutem numrin e telefonit?'), pa permendur 'te dhena te pavlefshme'.",
  REJECTED: "Rezervimi s'u pranua. Shpjegoji klientit natyrshem arsyen me te mundshme dhe propozo nje alternative.",
  UNKNOWN:
    "Dicka s'shkoi si duhet nga ana jone. Kerko ndjese natyrshem dhe thuaj qe dikush nga ekipi do ta kontaktoje se shpejti (pa permendur 'problem teknik').",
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