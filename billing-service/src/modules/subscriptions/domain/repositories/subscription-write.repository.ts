import { SubscriptionEntity } from "../entities/subscription.entity";
import { TransactionContext } from "../../../../common/domain/transaction-context";

export abstract class SubscriptionWriteRepository {
  abstract create(subscription: SubscriptionEntity, tx?: TransactionContext): Promise<SubscriptionEntity>;
  abstract update(subscription: SubscriptionEntity, tx?: TransactionContext): Promise<SubscriptionEntity>;
  abstract markExpiredNotifiedIfFirstTime(businessId: string, tx?: TransactionContext): Promise<boolean>;
  // Shenon qe kujtesa per kete fund periudhe u dergua. Kthen false nese ishte derguar tashme,
  // ose nese ndermjet kohes abonimi u rinovua / u ndryshua (s'ka me nevoje per kujtese).
  abstract markExpiryReminderSentIfFirstTime(
    subscriptionId: string,
    periodEnd: Date,
    tx?: TransactionContext,
  ): Promise<boolean>;
}