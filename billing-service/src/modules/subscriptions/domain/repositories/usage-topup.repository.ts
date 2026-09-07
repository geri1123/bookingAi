export interface CreateTopupParams {
  businessId: string;
  periodStart: Date;
  extraMessages: number;
  paddleTransactionId: string;
}

export abstract class UsageTopupRepository {
  // Idempotent - nese paddleTransactionId ekziston tashme (webhook i
  // perseritur nga Paddle, retry), injorohet heshtazi, s'krijon dyfish.
  abstract createIfNotExists(params: CreateTopupParams): Promise<void>;

  // Shuma e mesazheve shtese te blera per kete biznes, per kete periudhe
  // specifike faturimi (perdoret per te llogaritur limitin efektiv).
  abstract sumExtraMessages(businessId: string, periodStart: Date): Promise<number>;
}