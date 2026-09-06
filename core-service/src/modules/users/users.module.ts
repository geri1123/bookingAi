import { Module } from "@nestjs/common";
import { UserCreateRepository } from "./domain/repositories/user-create.repository";
import { PrismaUserCreateRepository } from "./infrastructure/persistence/repositories/prisma-user-create.repository";
import { PrismaUserFindRepository } from "./infrastructure/persistence/repositories/prisma-user-find.repository";
import { UserFindRepository } from "./domain/repositories/user-find.repository";
import { PasswordHasher } from "./domain/services/password-hasher";
import { BcryptPasswordHasher } from "./infrastructure/security/bcrypt-password-hasher";
import { VerificationTokenRepository } from "./domain/repositories/verification-token.repository";
import { PrismaVerificationTokenRepository } from "./infrastructure/persistence/repositories/prisma-verification-token.repository";
import { TokenGenerator } from "./domain/services/token-generator";
import { CryptoTokenGenerator } from "./infrastructure/security/crypto-token-generator";
import { RegisterUserUseCase } from "./application/use-cases/register-user.use-case";
import { UserAuthController } from "./presentation/controllers/user-auth.controller";
import { UserProfileController } from "./presentation/controllers/user-profile.controller";
import { VerifyEmailUseCase } from "./application/use-cases/verify-email.use-case";
import { UserUpdateRepository } from "./domain/repositories/user-update.repository";
import { PrismaUserUpdateRepository } from "./infrastructure/persistence/repositories/prisma-user-update.repository";
import { ResendVerificationUseCase } from "./application/use-cases/resend-verification.use-case";
import { RequestPasswordResetUseCase } from "./application/use-cases/request-password-reset.use-case";
import { ResetPasswordUseCase } from "./application/use-cases/reset-password.use-case";
import { UpdateProfileUseCase } from "./application/use-cases/update-profile.use-case";
import { GenerateUniqueUsernameService } from "./application/services/generate-unique-username.service";
import { GetUserMeUseCase } from "./application/use-cases/get-user-me.use-case";
import { ChangePasswordUseCase } from "./application/use-cases/change-password.use-case";

@Module({
  controllers: [UserAuthController, UserProfileController],
  providers: [
    { provide: UserCreateRepository, useClass: PrismaUserCreateRepository },
    { provide: UserFindRepository, useClass: PrismaUserFindRepository },
    { provide: PasswordHasher, useClass: BcryptPasswordHasher },
    { provide: UserUpdateRepository, useClass: PrismaUserUpdateRepository },
    { provide: VerificationTokenRepository, useClass: PrismaVerificationTokenRepository },
    { provide: TokenGenerator, useClass: CryptoTokenGenerator },
    ResendVerificationUseCase,
    RegisterUserUseCase,
    RequestPasswordResetUseCase,
    ResetPasswordUseCase,
    VerifyEmailUseCase,
    UpdateProfileUseCase,
    GenerateUniqueUsernameService,
    ChangePasswordUseCase,
    GetUserMeUseCase
  ],
  exports: [UserFindRepository, UserUpdateRepository, PasswordHasher, UserCreateRepository, TokenGenerator, GenerateUniqueUsernameService],
})
export class UsersModule {}