import { Injectable } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";

export type PlanTier = "FREE" | "STARTER" | "PRO" | "PRO_PLUS";

export class BillingServiceUnavailableError extends Error {}

const TIMEOUT_MS = 3_000;

@Injectable()
export class BillingServiceClient {
  constructor(private readonly appConfig: AppConfigService) {}

  // Kthen planin qe vlen tani per secilin biznes. Biznesi pa abonim, ose me
  // abonim te skaduar, kthehet si "FREE".
  async getEffectivePlanTiers(businessIds: string[]): Promise<Record<string, PlanTier>> {
    if (businessIds.length === 0) return {};

    const url = `${this.appConfig.billingServiceUrl}/internal/subscriptions/effective-tiers`;

    let response: Response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-internal-api-key": this.appConfig.internalApiKey,
        },
        body: JSON.stringify({ businessIds }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (err) {
      throw new BillingServiceUnavailableError(
        `billing-service s'u arrit: ${err instanceof Error ? err.message : String(err)}`,
      );
    }

    if (!response.ok) {
      throw new BillingServiceUnavailableError(`billing-service ktheu ${response.status}`);
    }

    const json = (await response.json()) as { tiers?: Record<string, PlanTier> };
    return json.tiers ?? {};
  }
}