import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, MaxLength } from "class-validator";
import { msg } from "../../../../common/helpers/validation-message.helper";
import { ErrorCode } from "../../../../common/errors/error-codes";
import { BusinessType, BusinessLanguage } from "../../domain/entities/business.entity";

export class CreateBusinessDto {
  @IsNotEmpty({ message: msg(ErrorCode.FIELD_REQUIRED) })
  @IsString({ message: msg(ErrorCode.FIELD_INVALID_TYPE, { type: "string" }) })
  name!: string;

  @IsNotEmpty({ message: msg(ErrorCode.FIELD_REQUIRED) })
  @IsEnum(BusinessType, { message: msg(ErrorCode.FIELD_INVALID_TYPE, { type: "BusinessType" }) })
  type!: BusinessType;

  @IsNotEmpty({ message: msg(ErrorCode.FIELD_REQUIRED) })
  @IsEnum(BusinessLanguage, { message: msg(ErrorCode.FIELD_INVALID_TYPE, { type: "BusinessLanguage" }) })
  language!: BusinessLanguage;



  @IsNotEmpty({ message: msg(ErrorCode.FIELD_REQUIRED) })
  @IsEmail({}, { message: msg(ErrorCode.FIELD_INVALID_EMAIL) })
  email!: string;

  @IsOptional()
  @IsString({ message: msg(ErrorCode.FIELD_INVALID_TYPE, { type: "string" }) })
  address?: string;

  // Timezone-i i browser-it (p.sh. "Europe/Tirane"), qe oraret te jene te sakta
  // qe ne fillim, para se biznesi te vendose lokacionin ne harte.
  @IsOptional()
  @IsString({ message: msg(ErrorCode.FIELD_INVALID_TYPE, { type: "string" }) })
  @MaxLength(64)
  timezone?: string;
}