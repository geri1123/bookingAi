import { Reservation as PrismaReservation, Prisma } from "@prisma/client";
import { ReservationEntity, ReservationStatus } from "../../../domain/entities/reservation.entity";

// Per t'i lexuar tavolinat shtese bashke me rezervimin: findMany({ include: RESERVATION_RESOURCE_IDS }).
export const RESERVATION_RESOURCE_IDS = {
  resources: { select: { resourceId: true } },
} satisfies Prisma.ReservationInclude;

// Rreshti nga databaza; `resources` vjen vetem kur query e perfshin (perndryshe tavolinat shtese = []).
export type ReservationRow = PrismaReservation & { resources?: { resourceId: string }[] };

export class ReservationMapper {
  static toDomain(raw: ReservationRow): ReservationEntity {
    return ReservationEntity.reconstitute({
      id: raw.id,
      businessId: raw.businessId,
      customerId: raw.customerId,
      serviceId: raw.serviceId,
      resourceId: raw.resourceId,
      extraResourceIds: (raw.resources ?? []).map((r) => r.resourceId).filter((id) => id !== raw.resourceId),
      employeeId: raw.employeeId,
      partySize: raw.partySize,
      startTime: raw.startTime,
      endTime: raw.endTime,
      status: raw.status as ReservationStatus,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(entity: ReservationEntity): Prisma.ReservationUncheckedCreateInput {
    const props = entity.toPersistence();
    return {
      id: props.id,
      businessId: props.businessId,
      customerId: props.customerId,
      serviceId: props.serviceId,
      resourceId: props.resourceId,
      employeeId: props.employeeId,
      partySize: props.partySize,
      startTime: props.startTime,
      endTime: props.endTime,
      status: props.status,
      // Vetem tavolinat SHTESE: rreshtin e tavolines kryesore e shton vete databaza (trigger).
      ...(props.extraResourceIds.length > 0
        ? { resources: { create: props.extraResourceIds.map((resourceId) => ({ resourceId })) } }
        : {}),
    };
  }
}