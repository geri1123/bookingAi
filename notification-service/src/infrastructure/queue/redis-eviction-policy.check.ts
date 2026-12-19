import { Injectable, Logger, OnApplicationBootstrap } from "@nestjs/common";
import Redis from "ioredis";
import { AppConfigService } from "../../config/config.service";

const MEMORY_WARNING_RATIO = 0.8;

// BullMQ kerkon qe Redis te MOS fshije celesa vete (maxmemory-policy = noeviction).
// Me cdo politike tjeter (p.sh. volatile-lru, default ne Redis Cloud), kur memoria
// mbushet Redis fshin celesa ne heshtje - edhe job-e email-esh dhe lock-e.
// Te gjitha sherbimet perdorin te njejtin Redis, prandaj mjafton ky kontroll ketu.
//
// Me noeviction, kur memoria mbushet, shkrimet e reja deshtojne (OOM) ne vend qe
// te humbasin te dhena. Rate limit-i dhe cache-i e kapin kete (fail-open), pra
// API-ja vazhdon te punoje; email-et provohen perseri nga Kafka.
@Injectable()
export class RedisEvictionPolicyCheck implements OnApplicationBootstrap {
  private readonly logger = new Logger(RedisEvictionPolicyCheck.name);

  constructor(private readonly config: AppConfigService) {}

  async onApplicationBootstrap(): Promise<void> {
    const redis = new Redis(this.config.redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 5_000,
      retryStrategy: () => null, // nje tentative e vetme - eshte vetem kontroll
    });
    let connectionError: Error | undefined;
    redis.on("error", (err) => {
      connectionError = err; // pa kete, ioredis printon "Unhandled error event"
    });

    try {
      await redis.connect();
      const info = await redis.info("memory");
      const field = (name: string) => info.match(new RegExp(`^${name}:(.*)$`, "m"))?.[1]?.trim();

      const policy = field("maxmemory_policy");
      if (!policy) {
        this.logger.warn(
          "Redis nuk e tregon maxmemory_policy. Kontrollo vete qe 'Data eviction policy' te jete 'No eviction'.",
        );
      } else if (policy !== "noeviction") {
        this.logger.error(
          `Redis maxmemory-policy eshte "${policy}", duhet "noeviction". Kur memoria mbushet, ` +
            "Redis do te fshije job-e email-esh pa asnje gabim. Ndryshoje te Redis Cloud: " +
            "Databases -> databaza -> Configuration -> Edit -> Data eviction policy -> No eviction.",
        );
      } else {
        this.logger.log("Redis maxmemory-policy: noeviction ✓");
      }

      const used = Number(field("used_memory"));
      const max = Number(field("maxmemory"));
      const usage = `${field("used_memory_human")} nga ${field("maxmemory_human")}`;
      if (max > 0 && used >= max) {
        this.logger.error(`Redis eshte PLOT (${usage}): shkrimet e reja po deshtojne. Rrit planin ose pastro celesat.`);
      } else if (max > 0 && used / max >= MEMORY_WARNING_RATIO) {
        this.logger.warn(`Redis po mbushet: ${Math.round((used / max) * 100)}% (${usage}).`);
      }
    } catch (err) {
      // Mos e ndal sherbimin per kete - eshte vetem kontroll.
      const reason = connectionError?.message ?? (err instanceof Error ? err.message : String(err));
      this.logger.warn(`S'u kontrollua politika e Redis: ${reason}`);
    } finally {
      redis.disconnect();
    }
  }
}