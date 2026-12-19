import { HttpStatus } from "@nestjs/common";
import { AppException } from "../../../../common/exceptions/app.exception";
import { ReservationErrorCode } from "../errors/reservation-error-codes.enum";

// Limitet per kanalet publike (AI/WhatsApp/web) — mbrojne nga dikush qe "ze" gjithe biznesin.
// Stafi nga dashboard-i s'i ka keto limite.
//
// Nje "rezervim" per klientin = te gjitha vendet (dhoma/tavolina/stafi) me TE NJEJTIN fillim dhe
// mbarim. P.sh. familja qe merr 2 dhoma per te njejtat net ka 1 rezervim me 2 dhoma — qofte si
// 1 rresht me 2 dhoma, qofte si 2 rreshta me nga 1 dhome.
export const MAX_ACTIVE_BOOKINGS_PER_CUSTOMER = 3;
export const MAX_UNITS_PER_BOOKING = 5;

export interface BookingSlot {
  startTime: Date;
  endTime: Date;
  // Sa dhoma/tavolina/vende ka rezervimi (pa vend = 1).
  units?: number;
}

function slotKey(slot: BookingSlot): string {
  return `${slot.startTime.getTime()}|${slot.endTime.getTime()}`;
}

const unitsOf = (slot: BookingSlot) => Math.max(1, slot.units ?? 1);

// existing: rezervimet aktive te klientit (nga databaza); next: ai qe po krijohet.
export function assertCustomerBookingLimits(existing: BookingSlot[], next: BookingSlot): void {
  const nextKey = slotKey(next);
  const unitsInSameBooking = existing
    .filter((slot) => slotKey(slot) === nextKey)
    .reduce((sum, slot) => sum + unitsOf(slot), 0);

  if (unitsInSameBooking + unitsOf(next) > MAX_UNITS_PER_BOOKING) {
    throw new AppException(
      ReservationErrorCode.TOO_MANY_UNITS_PER_BOOKING,
      { max: MAX_UNITS_PER_BOOKING },
      HttpStatus.CONFLICT,
    );
  }

  // Dhome/vend shtese per nje rezervim qe ekziston (p.sh. dhoma e dyte per te njejtat net).
  if (unitsInSameBooking > 0) return;

  const activeBookings = new Set(existing.map(slotKey)).size;
  if (activeBookings >= MAX_ACTIVE_BOOKINGS_PER_CUSTOMER) {
    throw new AppException(
      ReservationErrorCode.TOO_MANY_ACTIVE_RESERVATIONS,
      { field: "phone", max: MAX_ACTIVE_BOOKINGS_PER_CUSTOMER },
      HttpStatus.CONFLICT,
    );
  }
}