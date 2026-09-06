import { IsString, MinLength } from "class-validator";
import { ErrorCode } from "../../../../common/errors/error-codes"; // rregullo path-in sipas strukturës tënde

export class ChangePasswordDto {
  @IsString()
  currentPassword!: string;

  @IsString()
  @MinLength(8, {
    message: JSON.stringify({ code: ErrorCode.FIELD_MIN_LENGTH, params: { min: 8 } }),
  })
  newPassword!: string;
}