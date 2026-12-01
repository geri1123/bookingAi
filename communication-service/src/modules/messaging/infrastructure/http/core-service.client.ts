import { Injectable } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { fetchWithTimeout } from "../../../../common/http/fetch-with-timeout";
import { NonRetryableError } from "../../../../common/errors/non-retryable.error";

export interface ChannelLookupResult {
  businessId: string;
  isActive: boolean;
  aiEnabled: boolean;
  businessIsActive: boolean;
  accessToken: string | null;
}

@Injectable()
export class CoreServiceClient {
  constructor(private readonly appConfig: AppConfigService) {}

  async lookupChannel(channel: ChannelType, accountId: string): Promise<ChannelLookupResult | null> {
    const url = `${this.appConfig.coreServiceUrl}/internal/business-channels/lookup?channel=${channel}&accountId=${encodeURIComponent(accountId)}`;
    const response = await fetchWithTimeout(
      url,
      { headers: { "x-internal-api-key": this.appConfig.internalApiKey } },
      this.appConfig.coreServiceTimeoutMs,
      "core-service lookup",
    );

    if (response.status === 404) return null;
    if (response.status === 400 || response.status === 422) {
      throw new NonRetryableError(`core-service lookup refuzoi kerkesen: ${response.status}`);
    }
    // 5xx, 401/403 (konfigurim), 429 etj. -> riprovohet.
    if (!response.ok) throw new Error(`core-service lookup deshtoi: ${response.status}`);
    return (await response.json()) as ChannelLookupResult;
  }
}