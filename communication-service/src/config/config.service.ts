import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService) {}

  get port(): number {
    return Number(this.configService.get("PORT", 8082));
  }

  get serviceName(): string {
    return this.configService.get<string>("SERVICE_NAME", "communication-service");
  }

  get redisUrl(): string {
    return this.configService.get<string>("REDIS_URL", "redis://localhost:6379");
  }

  get coreServiceUrl(): string {
    return this.configService.get<string>("CORE_SERVICE_URL", "http://localhost:8080");
  }

  get aiServiceUrl(): string {
    return this.configService.get<string>("AI_SERVICE_URL", "http://localhost:8081");
  }

  get internalApiKey(): string {
    const key = this.configService.get<string>("INTERNAL_API_KEY");
    if (!key || key.length < 16) {
      throw new Error("INTERNAL_API_KEY must be set and be at least 16 characters.");
    }
    return key;
  }

  get metaWebhookVerifyToken(): string {
    const token = this.configService.get<string>("META_WEBHOOK_VERIFY_TOKEN");
    if (!token) throw new Error("META_WEBHOOK_VERIFY_TOKEN must be set.");
    return token;
  }

  get metaAppSecret(): string {
    const secret = this.configService.get<string>("META_APP_SECRET");
    if (!secret) throw new Error("META_APP_SECRET must be set.");
    return secret;
  }

  get metaGraphApiVersion(): string {
    return this.configService.get<string>("META_GRAPH_API_VERSION", "v21.0");
  }

  get metaGraphApiBaseUrl(): string {
    // META_GRAPH_API_BASE_URL lejon nje URL tjeter (p.sh. server testimi); default eshte Graph API.
    const override = this.configService.get<string>("META_GRAPH_API_BASE_URL");
    if (override) return override.replace(/\/+$/, "");
    return `https://graph.facebook.com/${this.metaGraphApiVersion}`;
  }

  // ---- Inbox i webhook-eve (riprovimet e mesazheve hyrese) ----

  // Sa mesazhe perpunohen njekohesisht (mesazhet e se njejtes bisede shkojne gjithmone me radhe).
  get inboxConcurrency(): number {
    return this.positiveInt("INBOX_CONCURRENCY", 10);
  }

  // Sa here provohet nje mesazh para se te shenohet FAILED (~20 min me backoff-in default).
  get inboxMaxAttempts(): number {
    return this.positiveInt("INBOX_MAX_ATTEMPTS", 8);
  }

  // Vonesa e riprovimit te pare (dyfishohet ne cdo riprovim, max 10 min).
  get inboxRetryBaseDelayMs(): number {
    return this.positiveInt("INBOX_RETRY_BASE_DELAY_MS", 5_000);
  }

  // ---- Timeout-et e thirrjeve HTTP (ms) ----

  get coreServiceTimeoutMs(): number {
    return this.positiveInt("CORE_SERVICE_TIMEOUT_MS", 10_000);
  }

  // ai-service mund te beje disa thirrje LLM + vegla per nje mesazh, prandaj ka kohe me te gjate.
  get aiServiceTimeoutMs(): number {
    return this.positiveInt("AI_SERVICE_TIMEOUT_MS", 180_000);
  }

  get metaApiTimeoutMs(): number {
    return this.positiveInt("META_API_TIMEOUT_MS", 20_000);
  }

  private positiveInt(name: string, fallback: number): number {
    const value = Number(this.configService.get<string>(name));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
  }
}