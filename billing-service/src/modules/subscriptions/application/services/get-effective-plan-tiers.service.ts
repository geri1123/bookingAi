import { Injectable } from "@nestjs/common";
import { SubscriptionFindRepository } from "../../domain/repositories/subscription-find.repository";
import { PlanFindRepository } from "../../domain/repositories/plan-find.repository";
import { PlanTier } from "../../domain/entities/plan.entity";

// Kthen planin qe vlen REALISHT per secilin biznes:
// - nje plan me pagese numerohet vetem nese abonimi eshte ACTIVE dhe brenda periudhes
//   (i njejti rregull si per aksesin AI - SubscriptionEntity.isCurrentlyValid);
// - abonim i skaduar/anuluar/PAST_DUE, ose pa abonim fare -> FREE.
@Injectable()
export class GetEffectivePlanTiersService {
  constructor(
    private readonly subscriptionFindRepo: SubscriptionFindRepository,
    private readonly planFindRepo: PlanFindRepository,
  ) {}

  async execute(businessIds: string[]): Promise<Record<string, PlanTier>> {
    const uniqueIds = [...new Set(businessIds)];
    if (uniqueIds.length === 0) return {};

    const [subscriptions, plans] = await Promise.all([
      this.subscriptionFindRepo.findByBusinessIds(uniqueIds),
      this.planFindRepo.findAll(),
    ]);

    const tierByPlanId = new Map(plans.map((plan) => [plan.id, plan.tier]));
    const now = new Date();

    const tiers: Record<string, PlanTier> = Object.fromEntries(uniqueIds.map((id) => [id, PlanTier.FREE]));

    for (const subscription of subscriptions) {
      const tier = tierByPlanId.get(subscription.planId) ?? PlanTier.FREE;
      tiers[subscription.businessId] = subscription.isCurrentlyValid(now) ? tier : PlanTier.FREE;
    }

    return tiers;
  }
}