export interface UsageTopupProps {
  id: string;
  businessId: string;
  periodStart: Date;
  extraMessages: number;
  paddleTransactionId: string;
  createdAt: Date;
}

export class UsageTopupEntity {
  private constructor(private readonly props: UsageTopupProps) {}

  static reconstitute(props: UsageTopupProps): UsageTopupEntity {
    return new UsageTopupEntity(props);
  }

  get id() {
    return this.props.id;
  }
  get businessId() {
    return this.props.businessId;
  }
  get periodStart() {
    return this.props.periodStart;
  }
  get extraMessages() {
    return this.props.extraMessages;
  }
  get paddleTransactionId() {
    return this.props.paddleTransactionId;
  }
  get createdAt() {
    return this.props.createdAt;
  }

  toPersistence(): UsageTopupProps {
    return { ...this.props };
  }
}