import { InboundMessageDraft, InboxMessage } from "../entities/inbound-message";

export interface ClaimedInboxBatch {
  /** Token-i i pronarit: vetem kush e ka kete token mund ta perditesoje mesazhin. */
  token: string;
  messages: InboxMessage[];
}

export abstract class InboundMessageInboxRepository {
  /** Ruan mesazhet; ato me dedupKey qe ekziston tashme injorohen. Kthen sa u shtuan. */
  abstract enqueue(drafts: InboundMessageDraft[]): Promise<number>;

  /**
   * Merr (claim) deri ne `limit` mesazhe gati per perpunim (PENDING me kohen e riprovimit
   * te arritur, ose PROCESSING me lease te skaduar) dhe ua jep nje lease prej `leaseMs`.
   */
  abstract claimBatch(limit: number, leaseMs: number): Promise<ClaimedInboxBatch>;

  /** Zgjat lease-in e mesazheve qe ende i perkasin ketij token-i. */
  abstract renewLeases(ids: string[], token: string, leaseMs: number): Promise<number>;

  /** Kthejne false nese mesazhi s'i perket me ketij token-i (lease-i skadoi dhe e mori dikush tjeter). */
  abstract markProcessed(id: string, token: string): Promise<boolean>;
  abstract scheduleRetry(id: string, token: string, error: string, delayMs: number): Promise<boolean>;
  abstract markFailed(id: string, token: string, error: string): Promise<boolean>;

  /** Pastron mesazhet e perfunduara te vjetra. */
  abstract deleteFinishedBefore(processedBefore: Date, failedBefore: Date): Promise<number>;
}