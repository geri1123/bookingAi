import { Injectable, Logger } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { ChannelType } from "../../domain/entities/channel-type.enum";
import { fetchWithTimeout } from "../../../../common/http/fetch-with-timeout";
import { NonRetryableError } from "../../../../common/errors/non-retryable.error";

export interface SendMessageParams {
  channel: ChannelType;
  senderAccountId: string;
  recipientExternalId: string;
  text: string;
  accessToken: string;
}

interface GraphApiErrorBody {
  error?: { message?: string; code?: number; error_subcode?: number; is_transient?: boolean };
}

@Injectable()
export class MetaMessagingClient {
  private readonly logger = new Logger(MetaMessagingClient.name);

  constructor(private readonly appConfig: AppConfigService) {}

  /** Dergon mesazhin dhe kthen id-ne qe i dha Meta (wamid / mid), nese e ktheu. */
  async sendMessage(params: SendMessageParams): Promise<string | null> {
    if (params.channel === ChannelType.WHATSAPP) {
      return this.sendWhatsapp(params);
    }
    return this.sendMessengerOrInstagram(params);
  }

  private async sendWhatsapp(params: SendMessageParams): Promise<string | null> {
    const url = `${this.appConfig.metaGraphApiBaseUrl}/${params.senderAccountId}/messages`;
    const json = (await this.post(url, params.accessToken, {
      messaging_product: "whatsapp",
      to: params.recipientExternalId,
      type: "text",
      text: { body: params.text },
    })) as { messages?: { id?: string }[] } | null;
    return json?.messages?.[0]?.id ?? null;
  }

  private async sendMessengerOrInstagram(params: SendMessageParams): Promise<string | null> {
    const url = `${this.appConfig.metaGraphApiBaseUrl}/${params.senderAccountId}/messages`;
    const json = (await this.post(url, params.accessToken, {
      recipient: { id: params.recipientExternalId },
      message: { text: params.text },
      messaging_type: "RESPONSE",
    })) as { message_id?: string } | null;
    return json?.message_id ?? null;
  }

  private async post(url: string, accessToken: string, body: unknown): Promise<unknown> {
    const response = await fetchWithTimeout(
      url,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify(body),
      },
      this.appConfig.metaApiTimeoutMs,
      "Meta Graph API",
    );

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      this.logger.error(`Meta Graph API dergimi deshtoi (${response.status}): ${errText}`);

      let parsed: GraphApiErrorBody | null = null;
      try {
        parsed = JSON.parse(errText) as GraphApiErrorBody;
      } catch {
        parsed = null;
      }

      const transient = parsed?.error?.is_transient === true || response.status >= 500 || response.status === 429;
      if (!transient && response.status >= 400 && response.status < 500) {
        // P.sh. token i skaduar, jashte dritares 24h, marres i pavlefshem: riprovimi s'ndihmon.
        throw new NonRetryableError(
          `Meta refuzoi dergimin (${response.status}${parsed?.error?.code ? `, code ${parsed.error.code}` : ""})`,
        );
      }
      throw new Error(`Meta send failed: ${response.status}`);
    }

    return response.json().catch(() => null);
  }
}