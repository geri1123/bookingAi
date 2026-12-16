import { BusinessMemberEntity, BusinessMemberRole } from "../entities/business-member.entity";
import { MembershipSummary } from "../read-models/membership-summary";
import { TransactionContext } from "../../../../common/domain/transaction-context";

export interface OwnedBusiness {
  businessId: string;
  businessName: string;
}

export abstract class BusinessMemberFindRepository {
  abstract findByUserId(userId: string): Promise<MembershipSummary[]>;
  // Bizneset ku perdoruesi eshte OWNER (role MANAGER/STAFF nuk numerohen).
  abstract findOwnedBusinesses(userId: string, tx?: TransactionContext): Promise<OwnedBusiness[]>;
  abstract isMember(userId: string, businessId: string): Promise<boolean>;
  abstract findMembership(userId: string, businessId: string): Promise<MembershipSummary | null>;
  abstract findOwner(businessId: string): Promise<BusinessMemberEntity | null>;
  abstract findByBusinessAndRoles(businessId: string, roles: BusinessMemberRole[]): Promise<BusinessMemberEntity[]>;
}