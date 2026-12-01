import { ChannelType } from "../entities/channel-type.enum";

export interface LogMessageParams {
  /** Id e mesazhit ne inbox qe e shkaktoi kete rresht — e ben regjistrimin idempotent. */
  inboxMessageId: string;
  businessId: string;
  channel: ChannelType;
  externalId: string;
  content: string;
  providerId?: string | null;
}

export abstract class MessageLogRepository {
  /** Ruan mesazhin hyres; nese eshte ruajtur ne nje perpjekje te meparshme, s'ben asgje. */
  abstract logInbound(params: LogMessageParams): Promise<void>;
  /** Ruan pergjigjen; nese eshte ruajtur ne nje perpjekje te meparshme, s'ben asgje. */
  abstract logOutbound(params: LogMessageParams): Promise<void>;
  /** A eshte derguar tashme pergjigjja per kete mesazh te inbox-it? */
  abstract hasOutboundReply(inboxMessageId: string): Promise<boolean>;
}