import { ReservationEntity } from "../entities/reservation.entity";
import { TransactionContext } from "../../../../common/domain/transaction-context";
import {
  ReservationListFilter,
  ReservationListItem,
  ReservationSummaryCounts,
} from "../read-models/reservation-list-item";

export interface OverlapQuery {
  employeeId?: string | null;
  resourceId?: string | null;
  // Disa tavolina njeheresh (grup): mbivendosje nese CILADO prej tyre eshte e zene.
  resourceIds?: string[];
  startTime: Date;
  endTime: Date;
}

export abstract class ReservationFindRepository {
  abstract findById(id: string, tx?: TransactionContext): Promise<ReservationEntity | null>;

  abstract findOverlapping(query: OverlapQuery, tx?: TransactionContext): Promise<ReservationEntity[]>;

  abstract findActiveByEmployeeBetween(employeeId: string, from: Date, to: Date): Promise<ReservationEntity[]>;

  abstract findAllByBusiness(
    businessId: string,
    from?: Date,
    to?: Date,
    limit?: number,
    offset?: number,
  ): Promise<{ reservations: ReservationEntity[]; total: number }>;

  // Per dashboard-in: rezervimet me emrin/telefonin e klientit, sherbimin, burimin dhe stafin,
  // me filtra (data, statuse, kerkim) dhe renditje.
  abstract listDetailed(filter: ReservationListFilter): Promise<{ items: ReservationListItem[]; total: number }>;

  // Numrat per kartat lart ne faqen e rezervimeve.
  abstract countSummary(
    businessId: string,
    todayStart: Date,
    todayEnd: Date,
    now: Date,
  ): Promise<ReservationSummaryCounts>;

  // Rezervimet AKTIVE (jo CANCELLED/COMPLETED, ne te ardhmen) te nje klienti te caktuar —
  // perdoret p.sh. kur klienti shkruan nga WhatsApp/Instagram dhe do te ndryshoje/anuloje
  // nje rezervim ekzistues, pa ditur ID-ne e tij.
  abstract findActiveByCustomer(customerId: string, businessId: string): Promise<ReservationEntity[]>;

  // Fillimi/mbarimi i rezervimeve aktive (ne te ardhmen) te klientit dhe sa dhoma/tavolina ka
  // secili (units) — per limitet e kanaleve publike.
  abstract findActiveSlotsByCustomer(
    customerId: string,
    businessId: string,
    tx?: TransactionContext,
  ): Promise<{ startTime: Date; endTime: Date; units: number }[]>;

  // Rezervime CONFIRMED qe endTime u ka kaluar - per cron-in qe i shenon
  // automatikisht COMPLETED (check-out ka ndodhur).
  abstract findConfirmedEndingBefore(date: Date): Promise<ReservationEntity[]>;

  // Kush eshte "ende mysafir" NE KETE MOMENT (startTime <= at <= endTime) -
  // ndryshe nga findAllByBusiness (qe filtron sipas startTime), kjo kap
  // sakte edhe qendrime shume-ditore te filluara me pare (hotel).
  abstract findCurrentlyActive(businessId: string, at: Date): Promise<ReservationEntity[]>;

  // Gjen 1 EMPLOYEE te lire direkt me 1 query SQL
  // biznese me shume employees (20-50+). Kthen null nese ASNJE s'eshte i lire.
  abstract findFirstAvailableEmployee(
    businessId: string,
    dayOfWeek: number,
    scheduleStartHHMM: string,
    scheduleEndHHMM: string,
    reservationStartTime: Date,
    reservationEndTime: Date,
    tx?: TransactionContext,
  ): Promise<string | null>;
}