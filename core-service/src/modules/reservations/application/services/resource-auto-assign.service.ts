import { HttpStatus, Injectable } from "@nestjs/common";
import { AppException } from "../../../../common/exceptions/app.exception";
import { TransactionContext } from "../../../../common/domain/transaction-context";

import { ResourceFindRepository } from "../../../resources/domain/repositories/resource-find.repository";

import { ReservationErrorCode } from "../../domain/errors/reservation-error-codes.enum";
import {
  MAX_ROOMS_PER_RESERVATION,
  MAX_TABLES_PER_RESERVATION,
  pickResourcesForParty,
} from "../../domain/policies/table-assignment";

export interface AutoAssignParams {
  businessId: string;
  startTime: Date;
  endTime: Date;
  partySize?: number;
  serviceId?: string;
  // Hotel: sa dhoma do klienti (pa te: sa me pak dhoma qe i nxene te gjithe).
  rooms?: number;
}

// Gjen VETE vendet e lira per nje rezervim: 1 query per te gjitha tavolinat/dhomat e lira ne ate
// interval, pastaj zgjedhja behet ne memorie (pickResourcesForParty) — performanca mbetet e njejte
// edhe per biznese me 50-100+ tavolina. Per grupe te medha bashkon disa tavolina/dhoma.
@Injectable()
export class ResourceAutoAssignService {
  constructor(private readonly resourceFindRepo: ResourceFindRepository) {}

  // Kthen vendet (id + emer) sipas emrit: i pari behet kryesori, te tjeret shtohen me te.
  async assign(params: AutoAssignParams, tx: TransactionContext): Promise<{ id: string; name: string }[]> {
    const free = await this.resourceFindRepo.findFree(params.businessId, params.startTime, params.endTime, tx);
    const pick = pickResourcesForParty(
      free.map((r) => r.toPersistence()),
      { partySize: params.partySize, serviceId: params.serviceId, rooms: params.rooms },
    );

    if (!pick.ok) {
      if (pick.reason === "PARTY_TOO_LARGE") {
        throw new AppException(
          ReservationErrorCode.PARTY_TOO_LARGE,
          { field: "partySize", maxTables: MAX_TABLES_PER_RESERVATION, maxRooms: MAX_ROOMS_PER_RESERVATION },
          HttpStatus.CONFLICT,
        );
      }
      throw new AppException(ReservationErrorCode.SLOT_TAKEN, { field: "resourceId" }, HttpStatus.CONFLICT);
    }

    return pick.resources.map((r) => ({ id: r.id, name: r.name }));
  }
}