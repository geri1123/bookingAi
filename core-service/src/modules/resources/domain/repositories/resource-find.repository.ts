import { ResourceEntity } from "../entities/resource.entity";
import { TransactionContext } from "../../../../common/domain/transaction-context";

export abstract class ResourceFindRepository {
  abstract findById(id: string): Promise<ResourceEntity | null>;
  abstract findAllByBusiness(
    businessId: string,
    params?: { skip?: number; take?: number }
  ): Promise<ResourceEntity[]>;
  abstract countByBusiness(businessId: string): Promise<number>;
  // Te gjitha tavolinat/dhomat qe s'kane asnje rezervim aktiv ne kete interval (1 query).
  // Cilat prej tyre i jepen rezervimit e vendos pickResourcesForParty.
  abstract findFree(businessId: string, startTime: Date, endTime: Date, tx?: TransactionContext): Promise<ResourceEntity[]>;
}