import { HttpStatus, Injectable, Logger } from "@nestjs/common";
import { AppConfigService } from "../../../../config/config.service";
import { TransactionContext } from "../../../../common/domain/transaction-context";
import { AppException } from "../../../../common/exceptions/app.exception";
import { BusinessErrorCode } from "../../domain/errors/business-error-codes.enum";
import { BusinessMemberFindRepository } from "../../domain/repositories/business-member-find.repository";
import {
  BillingServiceClient,
  BillingServiceUnavailableError,
} from "../../infrastructure/http/billing-service.client";

export type BusinessCreationEligibility =
  | { allowed: true; reason: "OK" }
  | { allowed: false; reason: "LIMIT_REACHED"; maxTotal: number }
  | { allowed: false; reason: "FREE_LIMIT_REACHED"; maxFree: number; freeBusinessNames: string[] };

// Rregullat:
// 1. Biznesi i pare krijohet gjithmone (pa thirrje te billing - regjistrimi s'varet nga billing).
// 2. Maksimumi BUSINESS_MAX_PER_OWNER biznese ku je OWNER (default 10).
// 3. Maksimumi BUSINESS_MAX_FREE_PER_OWNER biznese FALAS (default 1). Biznesi i ri fillon
//    gjithmone FALAS, prandaj nese e ke arritur kete numer, nje nga bizneset ekzistuese
//    duhet te kaloje ne plan me pagese.
// Bizneset PENDING_SETUP (te papërfunduara) numerohen gjithashtu.
@Injectable()
export class BusinessCreationEligibilityService {
  private readonly logger = new Logger(BusinessCreationEligibilityService.name);

  constructor(
    private readonly appConfig: AppConfigService,
    private readonly memberFindRepo: BusinessMemberFindRepository,
    private readonly billingClient: BillingServiceClient,
  ) {}

  async check(userId: string, tx?: TransactionContext): Promise<BusinessCreationEligibility> {
    const owned = await this.memberFindRepo.findOwnedBusinesses(userId, tx);
    if (owned.length === 0) {
      return { allowed: true, reason: "OK" };
    }

    const maxTotal = this.appConfig.businessMaxPerOwner;
    if (owned.length >= maxTotal) {
      return { allowed: false, reason: "LIMIT_REACHED", maxTotal };
    }

    let tiers: Record<string, string>;
    try {
      tiers = await this.billingClient.getEffectivePlanTiers(owned.map((b) => b.businessId));
    } catch (err) {
      if (err instanceof BillingServiceUnavailableError) {
        this.logger.error(`Kontrolli i limitit te bizneseve deshtoi per user ${userId}: ${err.message}`);
        // Fail-closed: pa e ditur planin s'e lejojme (perndryshe limiti anashkalohet
        // sa here bie billing-service). Regjistrimi i biznesit te pare s'preket.
        throw new AppException(BusinessErrorCode.BILLING_UNAVAILABLE, {}, HttpStatus.SERVICE_UNAVAILABLE);
      }
      throw err;
    }

    const freeBusinesses = owned.filter((b) => (tiers[b.businessId] ?? "FREE") === "FREE");
    const maxFree = this.appConfig.businessMaxFreePerOwner;

    if (freeBusinesses.length >= maxFree) {
      return {
        allowed: false,
        reason: "FREE_LIMIT_REACHED",
        maxFree,
        freeBusinessNames: freeBusinesses.map((b) => b.businessName),
      };
    }

    return { allowed: true, reason: "OK" };
  }

  async assertCanCreate(userId: string, tx?: TransactionContext): Promise<void> {
    const result = await this.check(userId, tx);
    if (result.allowed) return;

    if (result.reason === "LIMIT_REACHED") {
      throw new AppException(BusinessErrorCode.LIMIT_REACHED, { max: result.maxTotal }, HttpStatus.FORBIDDEN);
    }

    throw new AppException(
      BusinessErrorCode.FREE_LIMIT_REACHED,
      { max: result.maxFree, businesses: result.freeBusinessNames.join(", ") },
      HttpStatus.FORBIDDEN,
    );
  }
}