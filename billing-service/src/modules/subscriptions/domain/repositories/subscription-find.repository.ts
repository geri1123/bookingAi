import { SubscriptionEntity } from "../entities/subscription.entity";
import { TransactionContext } from "../../../../common/domain/transaction-context";

export abstract class SubscriptionFindRepository {
  abstract findByBusinessId(businessId: string): Promise<SubscriptionEntity | null>;

  // Per disa biznese njeheresh (p.sh. core-service kontrollon sa biznese FALAS ka nje pronar).
  abstract findByBusinessIds(businessIds: string[]): Promise<SubscriptionEntity[]>;

  // Perdoret nga webhook-u i Paddle: eventet e Paddle referojne subscription
  // ID/customer ID te TYRE (externalReference), jo businessId tone direkt.
  abstract findByExternalReference(externalReference: string): Promise<SubscriptionEntity | null>;

  // Perdoret nga job-e periodike (p.sh. cron qe kalon ne EXPIRED subscriptions
  // qe kane kaluar currentPeriodEnd pa u rinovuar).
  abstract findActiveExpiringBefore(date: Date): Promise<SubscriptionEntity[]>;

  // Kyc rreshtin (FOR UPDATE SKIP LOCKED) brenda transaction-it dhe e kthen.
  // Kthen null nese s'ekziston, ose nese po e mban nje instance tjeter ne te njejtin moment.
  abstract lockById(id: string, tx: TransactionContext): Promise<SubscriptionEntity | null>;
}