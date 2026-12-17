import { HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { BusinessEntity, BusinessType, BusinessLanguage } from "../../domain/entities/business.entity";
import { BusinessMemberEntity, BusinessMemberRole } from "../../domain/entities/business-member.entity";
import { BusinessCreateRepository } from "../../domain/repositories/business-create.repository";
import { BusinessFindRepository } from "../../domain/repositories/business-find.repository";
import { BusinessMemberCreateRepository } from "../../domain/repositories/business-member-create.repository";
import { TokenService, IssuedTokens } from "../../../auth/domain/services/token.service";
import { OutboxEventWriter } from "../../../../common/events/outbox-event-writer";
import { EventName } from "../../../../common/events/event-name.enum";
import { UserFindRepository } from "../../../users/domain/repositories/user-find.repository";
import { AppException } from "../../../../common/exceptions/app.exception";
import { BusinessErrorCode } from "../../domain/errors/business-error-codes.enum";
import { BusinessCreationEligibilityService } from "../services/business-creation-eligibility.service";

// Namespace i lock-ut (pg_advisory_xact_lock me 2 celesa int4). Hapesira me 2 celesa
// s'perplaset me lock-et 1-celesh (bigint) te rezervimeve.
const CREATE_BUSINESS_LOCK_NAMESPACE = 1001;

export interface CreateBusinessInput {
  userId: string;
  rememberMe: boolean;
  name: string;
  type: BusinessType;
  language: BusinessLanguage;
  phone?: string;
  email: string;  
  address?: string;
  timezone?: string;
}
export interface CreateBusinessOutput {
  businessId: string;
  tokens: IssuedTokens;
}

@Injectable()
export class CreateBusinessUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly businessCreateRepo: BusinessCreateRepository,
    private readonly businessFindRepo: BusinessFindRepository,
    private readonly businessMemberCreateRepo: BusinessMemberCreateRepository,
    private readonly tokenService: TokenService,
    private readonly outboxWriter: OutboxEventWriter,
    private readonly userFindRepo: UserFindRepository,
    private readonly eligibility: BusinessCreationEligibilityService,
  ) {}

  async execute(input: CreateBusinessInput): Promise<CreateBusinessOutput> {
    const owner = await this.userFindRepo.findById(input.userId);

    const existingByEmail = await this.businessFindRepo.findByEmail(input.email);
    if (existingByEmail) {
      throw new AppException(BusinessErrorCode.EMAIL_ALREADY_IN_USE, { field: "email" }, HttpStatus.CONFLICT);
    }

    const business = BusinessEntity.create({
      name: input.name,
      type: input.type,
      language: input.language,
      phone: input.phone,
      email: input.email,
      address: input.address,
      timezone: input.timezone,
    });

    const member = BusinessMemberEntity.create(input.userId, business.id, BusinessMemberRole.OWNER);

    await this.prisma.$transaction(
      async (tx) => {
        // Nje krijim biznesi per perdorues ne te njejten kohe: pa kete, 2 kerkesa
        // paralele do kalonin te dyja kontrollin e limitit dhe do krijonin 2 biznese.
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(${CREATE_BUSINESS_LOCK_NAMESPACE}::int, hashtext(${input.userId}))`;
        await this.eligibility.assertCanCreate(input.userId, tx);

        await this.businessCreateRepo.create(business, tx);
        await this.businessMemberCreateRepo.create(member, tx);

        await this.outboxWriter.write(
          EventName.BUSINESS_CREATED,
          business.id,
          {
            businessId: business.id,
            ownerId: input.userId,
            ownerEmail: owner?.email,
            ownerFirstName: owner?.firstName,
            name: business.name,
            type: business.type,
          },
          tx,
        );
      },
      // Kontrolli i limitit therret billing-service (timeout 3s) brenda transaksionit.
      { timeout: 10_000 },
    );

    const tokens = await this.tokenService.issueFullToken({
      userId: input.userId,
      businessId: business.id,
      role: BusinessMemberRole.OWNER,
      rememberMe: input.rememberMe,
    });

    return { businessId: business.id, tokens };
  }
}