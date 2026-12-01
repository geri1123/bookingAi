import { Inject, Injectable, Logger } from "@nestjs/common";
import { randomUUID } from "crypto";
import Redis from "ioredis";
import { REDIS_CLIENT } from "./redis.constants";

// Fshin lock-un VETEM nese eshte ende i yni (token-i perputhet).
const RELEASE_SCRIPT = `
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
else
  return 0
end
`;

// Zgjat skadimin e lock-ut VETEM nese eshte ende i yni.
const EXTEND_SCRIPT = `
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("pexpire", KEYS[1], ARGV[2])
else
  return 0
end
`;

export class LockAcquisitionTimeoutError extends Error {
  constructor(key: string) {
    super(`S'u mor dot lock-u per '${key}' brenda kohes se lejuar.`);
  }
}

@Injectable()
export class DistributedLockService {
  private readonly logger = new Logger(DistributedLockService.name);

  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

 
  async withLock<T>(
    key: string,
    fn: () => Promise<T>,
    options: { lockTtlMs?: number; maxWaitMs?: number; retryDelayMs?: number; maxHoldMs?: number } = {},
  ): Promise<T> {
    const lockTtlMs = options.lockTtlMs ?? 60_000;
    const maxWaitMs = options.maxWaitMs ?? 20_000;
    const retryDelayMs = options.retryDelayMs ?? 150;
    const maxHoldMs = options.maxHoldMs ?? 5 * 60_000;

    const lockKey = `lock:${key}`;
    const token = randomUUID();
    const deadline = Date.now() + maxWaitMs;

    while (true) {
      const acquired = await this.redis.set(lockKey, token, "PX", lockTtlMs, "NX");
      if (acquired === "OK") {
        break;
      }
      if (Date.now() >= deadline) {
        throw new LockAcquisitionTimeoutError(key);
      }
      await this.sleep(retryDelayMs);
    }

    const stopRenewing = this.startRenewing(lockKey, token, lockTtlMs, maxHoldMs);

    try {
      return await fn();
    } finally {
      stopRenewing();
      try {
        await this.redis.eval(RELEASE_SCRIPT, 1, lockKey, token);
      } catch (err) {
        this.logger.warn(`S'u lirua dot lock-u '${lockKey}': ${err instanceof Error ? err.message : err}`);
      }
    }
  }

  // Zgjat lock-un cdo lockTtlMs/3 derisa te thirret funksioni qe kthehet.
  private startRenewing(lockKey: string, token: string, lockTtlMs: number, maxHoldMs: number): () => void {
    const renewEveryMs = Math.max(100, Math.floor(lockTtlMs / 3));
    const stopAt = Date.now() + maxHoldMs;

    const timer = setInterval(async () => {
      if (Date.now() >= stopAt) {
        clearInterval(timer);
        this.logger.warn(`Lock-u '${lockKey}' u mbajt me shume se ${maxHoldMs / 1000}s; nuk zgjatet me.`);
        return;
      }
      try {
        const extended = await this.redis.eval(EXTEND_SCRIPT, 1, lockKey, token, String(lockTtlMs));
        if (extended !== 1) {
          clearInterval(timer);
          this.logger.warn(`Lock-u '${lockKey}' humbi para se te mbaronte puna.`);
        }
      } catch (err) {
        // Redis s'u pergjigj per nje moment: provon perseri ne intervalin e radhes.
        this.logger.warn(`S'u zgjat dot lock-u '${lockKey}': ${err instanceof Error ? err.message : err}`);
      }
    }, renewEveryMs);
    timer.unref?.();

    return () => clearInterval(timer);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}