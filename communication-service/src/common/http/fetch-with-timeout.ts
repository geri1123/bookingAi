/**
 * fetch() me timeout. Pa timeout, nje sherbim qe s'pergjigjet do ta mbante mesazhin
 * "ne perpunim" pafundesisht. Timeout-i trajtohet si gabim i perkohshem (riprovohet).
 */
export async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  label: string,
): Promise<Response> {
  try {
    return await fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
      throw new Error(`${label}: s'u pergjigj brenda ${timeoutMs}ms`);
    }
    throw new Error(`${label}: gabim rrjeti (${err instanceof Error ? err.message : String(err)})`);
  }
}