import { Injectable, NotFoundException } from "@nestjs/common";
import { BusinessFindRepository } from "../../domain/repositories/business-find.repository";
import { BusinessMemberFindRepository } from "../../domain/repositories/business-member-find.repository";
import { BusinessMapper } from "../../infrastructure/persistence/mappers/business.mapper";


@Injectable()
export class GetBusinessMe {
  constructor(
    private readonly businessFindRepository: BusinessFindRepository,
    private readonly businessMemberFindRepository: BusinessMemberFindRepository,
  ) {}

  async execute(businessId: string, userId: string) {
    const business =
      await this.businessFindRepository.findById(businessId);

    if (!business) {
      throw new NotFoundException("Business not found");
    }

    const membership = await this.businessMemberFindRepository.findMembership(userId, businessId);

    return {
      success: true,
      business: BusinessMapper.toResponse(business),
      role: membership?.role ?? null,
    };
  }
}