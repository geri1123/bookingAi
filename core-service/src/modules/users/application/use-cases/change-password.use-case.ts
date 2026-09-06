import { Injectable, HttpStatus } from "@nestjs/common";
import { UserFindRepository } from "../../domain/repositories/user-find.repository";
import { UserUpdateRepository } from "../../domain/repositories/user-update.repository";
import { PasswordHasher } from "../../domain/services/password-hasher";
import { AppException } from "../../../../common/exceptions/app.exception";
import { UserErrorCode } from "../../domain/errors/user-error-codes.enum";

export interface ChangePasswordInput {
  userId: string;
  currentPassword: string;
  newPassword: string;
}

const MIN_PASSWORD_LENGTH = 8;

@Injectable()
export class ChangePasswordUseCase {
  constructor(
    private readonly userFindRepo: UserFindRepository,
    private readonly userUpdateRepo: UserUpdateRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(input: ChangePasswordInput): Promise<void> {
    const user = await this.userFindRepo.findById(input.userId);
    if (!user) {
      throw new AppException(UserErrorCode.USER_NOT_FOUND, { field: "userId" }, HttpStatus.NOT_FOUND);
    }

    const isCurrentValid = await user.verifyPassword(input.currentPassword, this.passwordHasher);
    if (!isCurrentValid) {
      throw new AppException(
        UserErrorCode.INVALID_PASSWPORD,
        { field: "currentPassword" },
        HttpStatus.UNAUTHORIZED,
      );
    }

    if (input.newPassword.length < MIN_PASSWORD_LENGTH) {
      throw new AppException(
        UserErrorCode.WEAK_PASSWORD,
        { field: "newPassword", min: MIN_PASSWORD_LENGTH },
        HttpStatus.BAD_REQUEST,
      );
    }

    const isSameAsCurrent = await user.verifyPassword(input.newPassword, this.passwordHasher);
    if (isSameAsCurrent) {
      throw new AppException(
        UserErrorCode.NEW_PASSWORD_SAME_AS_CURRENT,
        { field: "newPassword" },
        HttpStatus.BAD_REQUEST,
      );
    }

    const hashedPassword = await this.passwordHasher.hash(input.newPassword);
    await this.userUpdateRepo.update(user.id, { password: hashedPassword });
  }
}