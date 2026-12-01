import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { NonRetryableError } from "../../../../common/errors/non-retryable.error";
import { InboundMessageInboxRepository } from "../../domain/repositories/inbound-message-inbox.repository";
import { InboxMessage } from "../../domain/entities/inbound-message";
import { HandleInboundMessageUseCase } from "../handle-inbound-message.use-case";

// Sa kohe "i perket" nje mesazh ketij procesi pa e rinovuar lease-in. Nese procesi bie,
// pas kesaj kohe mesazhi merret automatikisht nga nje proces tjeter (ose pas restart-it).
const LEASE_MS = 2 * 60_000;
const LEASE_RENEW_INTERVAL_MS = 30_000;
// Kur s'ka pune, sa shpesh kontrollohet DB-ja (webhook-et e zgjojne worker-in menjehere).
const IDLE_POLL_MS = 1_000;
// Backoff eksponencial: 5s, 10s, 20s, ... deri ne 10 min (baza: INBOX_RETRY_BASE_DELAY_MS).
const RETRY_MAX_DELAY_MS = 10 * 60_000;
// Pastrimi i mesazheve te vjetra te perfunduara.
const CLEANUP_INTERVAL_MS = 60 * 60_000;
const PROCESSED_RETENTION_MS = 7 * 24 * 60 * 60_000;
const FAILED_RETENTION_MS = 30 * 24 * 60 * 60_000;
// Ne shutdown, sa pritet qe te mbarojne mesazhet ne perpunim.
const SHUTDOWN_GRACE_MS = 5_000;

interface HeldMessage {
  message: InboxMessage;
  token: string;
}

/**
 * Perpunon mesazhet e ruajtura nga webhook-et ne tabelen inbound_webhook_messages.
 *
 * - Riprovime me backoff kur ai-service / core-service / Meta deshtojne perkohesisht.
 * - Mesazhet e se njejtes bisede perpunohen me radhe; bisedat e ndryshme paralelisht.
 * - Cdo mesazh i marre ka nje token pronari + lease qe rinovohet; nese procesi bie, nje
 *   proces tjeter e merr pasi skadon lease-i, dhe perditesimet e procesit te vjeter refuzohen.
 */
@Injectable()
export class InboxWorkerService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(InboxWorkerService.name);

  private readonly held = new Map<string, HeldMessage>();
  private readonly conversationChains = new Map<string, Promise<void>>();

  private stopped = false;
  private loopPromise: Promise<void> | null = null;
  private renewTimer: NodeJS.Timeout | null = null;
  private wakeRequested = false;
  private wakeSleeper: (() => void) | null = null;
  private lastCleanupAt = 0;

  constructor(
    private readonly inbox: InboundMessageInboxRepository,
    private readonly handleInboundMessage: HandleInboundMessageUseCase,
    private readonly appConfig: AppConfigService,
  ) {}

  onApplicationBootstrap(): void {
    this.renewTimer = setInterval(() => void this.renewLeases(), LEASE_RENEW_INTERVAL_MS);
    this.renewTimer.unref();
    this.loopPromise = this.runLoop();
  }

  async onModuleDestroy(): Promise<void> {
    this.stopped = true;
    this.wake();
    if (this.loopPromise) await this.loopPromise;

    const inFlight = Promise.allSettled([...this.conversationChains.values()]);
    await Promise.race([inFlight, new Promise((resolve) => setTimeout(resolve, SHUTDOWN_GRACE_MS))]);

    if (this.renewTimer) clearInterval(this.renewTimer);
  }

  /** Thirret nga webhook-et pasi ruajne mesazhe te reja, qe te perpunohen pa pritur poll-in. */
  wake(): void {
    this.wakeRequested = true;
    this.wakeSleeper?.();
  }

  private async runLoop(): Promise<void> {
    while (!this.stopped) {
      try {
        await this.claimAndDispatch();
      } catch (err) {
        this.logger.error(`Marrja e mesazheve nga inbox-i deshtoi: ${errorMessage(err)}`);
      }

      try {
        await this.cleanupIfDue();
      } catch (err) {
        this.logger.warn(`Pastrimi i inbox-it deshtoi: ${errorMessage(err)}`);
      }

      await this.sleep(IDLE_POLL_MS);
    }
  }

  private async claimAndDispatch(): Promise<void> {
    const capacity = this.appConfig.inboxConcurrency - this.held.size;
    if (capacity <= 0) return;

    const { token, messages } = await this.inbox.claimBatch(capacity, LEASE_MS);
    for (const message of messages) {
      this.dispatch(message, token);
    }
  }

  private dispatch(message: InboxMessage, token: string): void {
    this.held.set(message.id, { message, token });

    const key = conversationKey(message);
    const previous = this.conversationChains.get(key) ?? Promise.resolve();
    const current: Promise<void> = previous
      .then(() => this.process(message, token))
      .catch((err) => this.logger.error(`Gabim i papritur per mesazhin ${message.id}: ${errorMessage(err)}`))
      .finally(() => {
        this.held.delete(message.id);
        if (this.conversationChains.get(key) === current) {
          this.conversationChains.delete(key);
        }
        // U lirua nje vend -> merr mesazhin e radhes pa pritur poll-in.
        this.wake();
      });

    this.conversationChains.set(key, current);
  }

  private async process(message: InboxMessage, token: string): Promise<void> {
    try {
      await this.handleInboundMessage.execute(message);
    } catch (err) {
      await this.handleFailure(message, token, err);
      return;
    }

    const stillOwned = await this.inbox.markProcessed(message.id, token);
    if (!stillOwned) {
      this.logger.warn(`Mesazhi ${message.id} u perpunua, por lease-i i tij kishte skaduar (e mori nje proces tjeter).`);
    }
  }

  private async handleFailure(message: InboxMessage, token: string, err: unknown): Promise<void> {
    const reason = errorMessage(err);
    const maxAttempts = this.appConfig.inboxMaxAttempts;

    if (err instanceof NonRetryableError || message.attempts >= maxAttempts) {
      const why = err instanceof NonRetryableError ? "gabim i perhershem" : `${message.attempts} perpjekje`;
      this.logger.error(`Mesazhi ${message.dedupKey} u shenua FAILED (${why}): ${reason}`);
      await this.inbox.markFailed(message.id, token, reason);
      return;
    }

    const delayMs = retryDelayMs(message.attempts, this.appConfig.inboxRetryBaseDelayMs);
    this.logger.warn(
      `Mesazhi ${message.dedupKey} deshtoi (perpjekja ${message.attempts}/${maxAttempts}), ` +
        `riprovohet pas ${(delayMs / 1000).toFixed(1)}s: ${reason}`,
    );
    await this.inbox.scheduleRetry(message.id, token, reason, delayMs);
  }

  private async renewLeases(): Promise<void> {
    if (this.held.size === 0) return;

    const idsByToken = new Map<string, string[]>();
    for (const { message, token } of this.held.values()) {
      const ids = idsByToken.get(token) ?? [];
      ids.push(message.id);
      idsByToken.set(token, ids);
    }

    for (const [token, ids] of idsByToken) {
      try {
        await this.inbox.renewLeases(ids, token, LEASE_MS);
      } catch (err) {
        this.logger.warn(`Rinovimi i lease-ve deshtoi: ${errorMessage(err)}`);
      }
    }
  }

  private async cleanupIfDue(): Promise<void> {
    const now = Date.now();
    if (now - this.lastCleanupAt < CLEANUP_INTERVAL_MS) return;
    this.lastCleanupAt = now;

    const removed = await this.inbox.deleteFinishedBefore(
      new Date(now - PROCESSED_RETENTION_MS),
      new Date(now - FAILED_RETENTION_MS),
    );
    if (removed > 0) this.logger.log(`Inbox cleanup: u fshine ${removed} mesazhe te vjetra.`);
  }

  private sleep(ms: number): Promise<void> {
    if (this.wakeRequested || this.stopped) {
      this.wakeRequested = false;
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        this.wakeSleeper = null;
        this.wakeRequested = false;
        resolve();
      };
      const timer = setTimeout(done, ms);
      this.wakeSleeper = done;
    });
  }
}

function conversationKey(message: InboxMessage): string {
  return `${message.channel}|${message.receivingAccountId}|${message.senderExternalId}`;
}

/** 5s, 10s, 20s, 40s ... (max 10 min), me pak jitter qe riprovimet te mos bien te gjitha njeheresh. */
export function retryDelayMs(attempt: number, baseDelayMs: number): number {
  const exponential = baseDelayMs * 2 ** Math.max(0, attempt - 1);
  const capped = Math.min(exponential, RETRY_MAX_DELAY_MS);
  const jitter = Math.floor(Math.random() * 0.2 * capped);
  return capped + jitter;
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}