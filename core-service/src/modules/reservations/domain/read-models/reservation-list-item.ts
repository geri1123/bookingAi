import { ReservationProps, ReservationStatus } from "../entities/reservation.entity";

// Rezervimi bashke me emrat qe i duhen dashboard-it (kush, cfare, ku, me ke).
// Mban edhe te gjitha fushat e vjetra (customerId, serviceId, ...), qe kodi ekzistues te mos prishet.
export interface ReservationListItem extends ReservationProps {
  customer: { id: string; name: string; phone: string; email: string | null };
  service: { id: string; name: string };
  resource: { id: string; name: string; type: string } | null;
  // Te gjitha tavolinat/dhomat sipas emrit, p.sh. grup qe bashkon 4 tavolina.
  resources: { id: string; name: string; type: string }[];
  employee: { id: string; name: string } | null;
}

export interface ReservationListFilter {
  businessId: string;
  from?: Date;
  to?: Date;
  statuses?: ReservationStatus[];
  // Kerkim sipas emrit ose telefonit te klientit.
  search?: string;
  order: "asc" | "desc";
  limit: number;
  offset: number;
}

export interface ReservationSummaryCounts {
  // Rezervime qe fillojne sot (pa te anuluarat).
  today: number;
  // Rezervime te ardhshme qe s'jane anuluar (PENDING/CONFIRMED, startTime >= tani).
  upcoming: number;
  // Kush eshte "brenda" tani (startTime <= tani <= endTime, CONFIRMED) - p.sh. mysafiret e hotelit.
  inHouse: number;
  // Rezervime te sotme te anuluara.
  cancelledToday: number;
}