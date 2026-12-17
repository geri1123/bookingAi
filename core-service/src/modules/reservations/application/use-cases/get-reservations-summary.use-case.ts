import { Injectable } from "@nestjs/common";
import { ReservationFindRepository } from "../../domain/repositories/reservation-find.repository";
import { ReservationSummaryCounts } from "../../domain/read-models/reservation-list-item";
import { BusinessFindRepository } from "../../../business/domain/repositories/business-find.repository";
import { localDateInZone, zonedDayRange } from "../../../../common/utils/time";

export interface ReservationsSummaryResult extends ReservationSummaryCounts {
  businessTimezone: string;
  // Data e sotme ne oren e biznesit ("YYYY-MM-DD"), qe frontend-i te dije cila eshte "sot".
  todayDate: string;
}

// Numrat per kartat lart ne faqen e rezervimeve: sot, ne vazhdim, brenda tani, anuluar sot.
@Injectable()
export class GetReservationsSummaryUseCase {
  constructor(
    private readonly reservationFindRepo: ReservationFindRepository,
    private readonly businessFindRepo: BusinessFindRepository,
  ) {}

  async execute(businessId: string): Promise<ReservationsSummaryResult> {
    const business = await this.businessFindRepo.findById(businessId);
    const timezone = business?.timezone ?? "UTC";

    const now = new Date();
    const todayDate = localDateInZone(now, timezone);
    const { start, end } = zonedDayRange(todayDate, timezone);

    const counts = await this.reservationFindRepo.countSummary(businessId, start, end, now);
    return { ...counts, businessTimezone: timezone, todayDate };
  }
}