import { Injectable } from "@nestjs/common";
import { ReservationStatus } from "../../domain/entities/reservation.entity";
import { ReservationFindRepository } from "../../domain/repositories/reservation-find.repository";
import { ReservationListItem } from "../../domain/read-models/reservation-list-item";
import { BusinessFindRepository } from "../../../business/domain/repositories/business-find.repository";
import { localDateInZone, zonedDayRange } from "../../../../common/utils/time";

export interface ListReservationsInput {
  businessId: string;
  from?: Date;
  to?: Date;
  statuses?: ReservationStatus[];
  search?: string;
  order?: "asc" | "desc";
  limit?: number;
  offset?: number;
}

export interface ListReservationsResult {
  reservations: ReservationListItem[];
  total: number;
  limit: number;
  offset: number;
  businessTimezone: string;
}

const MAX_LIMIT = 100;
const DEFAULT_LIMIT = 20;
const MAX_SEARCH_LENGTH = 100;

@Injectable()
export class ListReservationsUseCase {
  constructor(
    private readonly reservationFindRepo: ReservationFindRepository,
    private readonly businessFindRepo: BusinessFindRepository,
  ) {}

  async execute(input: ListReservationsInput): Promise<ListReservationsResult> {
    const limit = Math.min(Math.max(input.limit ?? DEFAULT_LIMIT, 1), MAX_LIMIT);
    const offset = Math.max(input.offset ?? 0, 0);

    const business = await this.businessFindRepo.findById(input.businessId);
    const timezone = business?.timezone ?? "UTC";

    // Pa from/to: dita e SOTME ne oren e biznesit (jo ne UTC - perndryshe ne Shqiperi
    // rezervimet 00:00-01:00 do te dilnin te dita e gabuar).
    let { from, to } = input;
    if (!from && !to) {
      const today = zonedDayRange(localDateInZone(new Date(), timezone), timezone);
      from = today.start;
      to = today.end;
    }

    const { items, total } = await this.reservationFindRepo.listDetailed({
      businessId: input.businessId,
      from,
      to,
      statuses: input.statuses,
      search: input.search?.slice(0, MAX_SEARCH_LENGTH),
      order: input.order ?? "asc",
      limit,
      offset,
    });

    return { reservations: items, total, limit, offset, businessTimezone: timezone };
  }
}