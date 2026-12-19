import { HttpStatus, Injectable } from "@nestjs/common";
import { AppException } from "../../../../common/exceptions/app.exception";
import { ReservationErrorCode } from "../../domain/errors/reservation-error-codes.enum";
import { pickResourcesForParty } from "../../domain/policies/table-assignment";

import { ResourceEntity, ResourceType } from "../../../resources/domain/entities/resource.entity";
import { ResourceFindRepository } from "../../../resources/domain/repositories/resource-find.repository";

export interface CheckResourceAvailabilityInput {
  businessId: string;
  startTime: Date;
  endTime: Date;
  partySize?: number; // p.sh. 4 veta
  resourceType?: ResourceType; // p.sh. vetem TABLE, jo ROOM
  serviceId?: string;
  rooms?: number; // hotel: sa dhoma do klienti
}

// A ka vend per kete grup ne kete ore, dhe cilat tavolina do i jepeshin (bashkuar nese duhet).
export type PartyFit =
  | { possible: true; seats: number; resources: { id: string; name: string; capacity: number }[] }
  | { possible: false; reason: "NO_FREE_RESOURCE" | "PARTY_TOO_LARGE" };

export interface CheckResourceAvailabilityResult {
  resources: ResourceEntity[];
  partyFit: PartyFit | null;
}

@Injectable()
export class CheckResourceAvailabilityUseCase {
  constructor(private readonly resourceFindRepo: ResourceFindRepository) {}

  async execute(input: CheckResourceAvailabilityInput): Promise<CheckResourceAvailabilityResult> {
    if (input.startTime >= input.endTime) {
      throw new AppException(ReservationErrorCode.INVALID_TIME_RANGE, { field: "endTime" }, HttpStatus.BAD_REQUEST);
    }

    // 1 query: vendet pa asnje rezervim aktiv ne kete interval (perfshire tavolinat e bashkuara te grupeve).
    let free = await this.resourceFindRepo.findFree(input.businessId, input.startTime, input.endTime);

    if (input.resourceType) {
      free = free.filter((r) => r.type === input.resourceType);
    }

    const partyFit =
      input.partySize || input.rooms ? describePartyFit(free, input.partySize, input.serviceId, input.rooms) : null;

    // Te gjitha vendet e lira, edhe ato me te vogla se grupi: tavolinat bashkohen dhe nje grup
    // mund te marre disa dhoma. A ka vend per grupin e tregon `partyFit`.
    return { resources: free, partyFit };
  }
}

function describePartyFit(
  free: ResourceEntity[],
  partySize: number | undefined,
  serviceId: string | undefined,
  rooms: number | undefined,
): PartyFit {
  const pick = pickResourcesForParty(free.map((r) => r.toPersistence()), { partySize, serviceId, rooms });
  if (!pick.ok) return { possible: false, reason: pick.reason };
  return {
    possible: true,
    seats: pick.seats,
    resources: pick.resources.map((r) => ({ id: r.id, name: r.name, capacity: r.capacity })),
  };
}