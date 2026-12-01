/**
 * Gabim qe NUK ka kuptim te riprovohet (p.sh. 400 nga ai-service, token i pavlefshem te Meta).
 * InboxWorkerService e shenon mesazhin FAILED menjehere, pa i harxhuar riprovimet.
 * Cdo gabim tjeter trajtohet si i perkohshem dhe riprovohet me backoff.
 */
export class NonRetryableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NonRetryableError";
  }
}

/** Statuset HTTP 4xx qe megjithate jane te perkohshme (ia vlen te riprovohen). */
export function isRetryableHttpStatus(status: number): boolean {
  return status >= 500 || status === 408 || status === 409 || status === 423 || status === 425 || status === 429;
}