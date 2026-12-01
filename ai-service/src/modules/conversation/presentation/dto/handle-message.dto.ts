import { IsEnum, IsOptional, IsString, IsUUID, MaxLength, MinLength } from "class-validator";
import { CommunicationChannel } from "../../domain/repositories/conversation.repository";

export class HandleMessageDto {
  @IsUUID()
  businessId!: string;

  @IsString()
  @MinLength(1)
  customerExternalId!: string; 

  @IsEnum(CommunicationChannel)
  channel!: CommunicationChannel;

  @IsString()
  @MinLength(1)
  text!: string;

  // ID unike e mesazhit nga communication-service (dedupKey). Perdoret per idempotency:
  // i njejti mesazh i derguar dy here perpunohet vetem nje here.
  @IsOptional()
  @IsString()
  @MaxLength(300)
  messageId?: string;
}