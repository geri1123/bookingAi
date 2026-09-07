import { Injectable, HttpStatus } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { AppException } from "../../../../common/exceptions/app.exception";
import { SubscriptionErrorCode } from "../../domain/errors/subscription-error-codes.enum";

export interface TopupCheckoutResult {
  checkoutUrl: string;
  transactionId: string;
}

@Injectable()
export class PurchaseMessageTopupUseCase {
  constructor(
    private readonly appConfig: AppConfigService,
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
  ) {}

  async execute(businessId: string): Promise<TopupCheckoutResult> {
    const subscription = await this.subscriptionFindRepo.findByBusinessId(businessId);
    if (!subscription) {
      throw new AppException(
        SubscriptionErrorCode.SUBSCRIPTION_NOT_FOUND,
        { field: "businessId" },
        HttpStatus.NOT_FOUND,
      );
    }

    if (subscription.paymentProvider !== "paddle" || !subscription.externalReference) {
      throw new AppException(
        SubscriptionErrorCode.NOT_LINKED_TO_PADDLE,
        { field: "_general" },
        HttpStatus.BAD_REQUEST,
      );
    }

    const response = await fetch(`${this.appConfig.paddleApiBaseUrl}/transactions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.appConfig.paddleApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [{ price_id: this.appConfig.topupPriceId, quantity: 1 }],
        custom_data: { businessId, type: "topup" },
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new AppException(
        SubscriptionErrorCode.PADDLE_TOPUP_FAILED,
        { field: "_general", paddleError: errBody },
        HttpStatus.BAD_GATEWAY,
      );
    }

    const data = (await response.json()) as {
      data: { id: string; checkout: { url: string } };
    };

    return { checkoutUrl: data.data.checkout.url, transactionId: data.data.id };
  }
}