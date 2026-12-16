import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common";
import { InternalApiKeyGuard } from "../../../../common/guards/internal-api-key.guard";
import { GetEffectivePlanTiersService } from "../../application/services/get-effective-plan-tiers.service";
import { EffectiveTiersDto } from "../dto/effective-tiers.dto";

// Vetem per sherbimet e tjera (core-service), me x-internal-api-key.
// Core e therret kur dikush krijon nje biznes te ri, per te ditur sa biznese
// FALAS ka tashme pronari.
@Controller("internal/subscriptions")
@UseGuards(InternalApiKeyGuard)
export class InternalPlanTiersController {
  constructor(private readonly getEffectivePlanTiers: GetEffectivePlanTiersService) {}

  @Post("effective-tiers")
  @HttpCode(HttpStatus.OK)
  async effectiveTiers(@Body() dto: EffectiveTiersDto) {
    const tiers = await this.getEffectivePlanTiers.execute(dto.businessIds);
    return { success: true, tiers };
  }
}