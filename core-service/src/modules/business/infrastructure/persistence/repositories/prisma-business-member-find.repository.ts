import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { TransactionContext } from "../../../../../common/domain/transaction-context";
import { PrismaService } from "../../../../../infrastructure/prisma/prisma.service";
import { BusinessMemberFindRepository, OwnedBusiness } from "../../../domain/repositories/business-member-find.repository";
import { MembershipSummary } from "../../../domain/read-models/membership-summary";
import { BusinessMemberEntity, BusinessMemberRole } from "../../../domain/entities/business-member.entity";
import { BusinessMemberMapper } from "../mappers/business-member.mapper";

@Injectable()
export class PrismaBusinessMemberFindRepository implements BusinessMemberFindRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findOwnedBusinesses(userId: string, tx?: TransactionContext): Promise<OwnedBusiness[]> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const rows = await client.businessMember.findMany({
      where: { userId, role: BusinessMemberRole.OWNER },
      select: { businessId: true, business: { select: { name: true } } },
      orderBy: { createdAt: "asc" },
    });
    return rows.map((row) => ({ businessId: row.businessId, businessName: row.business.name }));
  }

  async findByUserId(userId: string): Promise<MembershipSummary[]> {
    const rows = await this.prisma.businessMember.findMany({
      where: { userId },
      include: { business: { select: { name: true  , profileImageUrl: true} } },
    });
    return rows.map((row) => ({
      businessId: row.businessId,
      businessName: row.business.name,
      role: row.role as MembershipSummary["role"],
      profileImageUrl: row.business.profileImageUrl,
    }));
  }

  async isMember(userId: string, businessId: string): Promise<boolean> {
    const count = await this.prisma.businessMember.count({ where: { userId, businessId } });
    return count > 0;
  }

  async findMembership(userId: string, businessId: string): Promise<MembershipSummary | null> {
    const row = await this.prisma.businessMember.findFirst({
      where: { userId, businessId },
      include: { business: { select: { name: true  , profileImageUrl: true} } },
    });
    if (!row) return null;
    return {
      businessId: row.businessId,
      businessName: row.business.name,
      role: row.role as MembershipSummary["role"],
      profileImageUrl: row.business.profileImageUrl,
    };
  }

  async findOwner(businessId: string): Promise<BusinessMemberEntity | null> {
    const row = await this.prisma.businessMember.findFirst({ where: { businessId, role: "OWNER" } });
    return row ? BusinessMemberMapper.toDomain(row) : null;
  }

  async findByBusinessAndRoles(businessId: string, roles: BusinessMemberRole[]): Promise<BusinessMemberEntity[]> {
    const rows = await this.prisma.businessMember.findMany({
      where: { businessId, role: { in: roles } },
    });
    return rows.map((row) => BusinessMemberMapper.toDomain(row));
  }
}