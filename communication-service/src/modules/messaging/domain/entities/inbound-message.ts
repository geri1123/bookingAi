import { ChannelType } from "./channel-type.enum";

/** Mesazh hyres i nxjerre nga payload-i i webhook-ut, gati per t'u ruajtur ne inbox. */
export interface InboundMessageDraft {
  channel: ChannelType;
  /** Celes unik per deduplikim: "<kanali>:<id e mesazhit te Meta-s>". */
  dedupKey: string;
  /** wamid (WhatsApp) ose mid (Messenger/Instagram); null nese Meta s'e dergoi. */
  providerId: string | null;
  /** phone_number_id (WhatsApp) ose page/IG account id qe e mori mesazhin. */
  receivingAccountId: string;
  /** Numri i telefonit (WhatsApp) ose PSID/IGSID i klientit. */
  senderExternalId: string;
  text: string;
}

/** Mesazh i marre (claim) nga inbox-i per perpunim. */
export interface InboxMessage extends InboundMessageDraft {
  id: string;
  /** Numri i perpjekjeve, PERFSHIRE perpjekjen aktuale. */
  attempts: number;
}