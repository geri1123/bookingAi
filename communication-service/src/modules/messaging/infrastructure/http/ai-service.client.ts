import { Injectable, Logger } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { fetchWithTimeout } from "../../../../common/http/fetch-with-timeout";
import { NonRetryableError } from "../../../../common/errors/non-retryable.error";

export interface HandleIncomingMessageParams {
  businessId: string;
  customerExternalId: string;
  channel: ChannelType;
  text: string;
  /**
   * Idempotency key: i njejti per cdo riprovim te te njejtit mesazh. ai-service e perdor qe
   * te mos e konsumoje kuoten, te mos e shtoje ne histori dhe te mos ekzekutoje veglat dy here.
   */
  messageId: string;
}

@Injectable()
export class AiServiceClient {
  private readonly logger = new Logger(AiServiceClient.name);

  constructor(private readonly appConfig: AppConfigService) {}

  async handleIncomingMessage(params: HandleIncomingMessageParams): Promise<string> {
    const url = `${this.appConfig.aiServiceUrl}/internal/conversations/handle-message`;

    const response = await fetchWithTimeout(
      url,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-internal-api-key": this.appConfig.internalApiKey,
        },
        body: JSON.stringify(params),
      },
      this.appConfig.aiServiceTimeoutMs,
      "ai-service",
    );

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      this.logger.error(`ai-service u pergjigj me ${response.status}: ${body}`);
      // 400/422 = kerkese e pavlefshme; riprovimi do jape te njejtin rezultat.
      if (response.status === 400 || response.status === 422) {
        throw new NonRetryableError(`ai-service refuzoi mesazhin (${response.status})`);
      }
      throw new Error(`ai-service error ${response.status}`);
    }

    const json = (await response.json()) as { replyText?: string };
    return json.replyText ?? "";
  }
}