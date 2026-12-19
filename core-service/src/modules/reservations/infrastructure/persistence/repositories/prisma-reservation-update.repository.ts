import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../../../../../infrastructure/prisma/prisma.service";
import { ReservationUpdateRepository } from "../../../domain/repositories/reservation-update.repository";
import { ReservationEntity } from "../../../domain/entities/reservation.entity";
import { TransactionContext } from "../../../../../common/domain/transaction-context";
import { RESERVATION_RESOURCE_IDS, ReservationMapper } from "../mappers/reservation.mapper";

@Injectable()
export class PrismaReservationUpdateRepository implements ReservationUpdateRepository {
  constructor(private readonly prisma: PrismaService) {}

  async update(reservation: ReservationEntity, tx?: TransactionContext): Promise<ReservationEntity> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const props = reservation.toPersistence();
    const updated = await client.reservation.update({
      where: { id: props.id },
      data: {
        status: props.status,
        startTime: props.startTime,
        endTime: props.endTime,
        resourceId: props.resourceId,
        employeeId: props.employeeId,
        partySize: props.partySize,
      },
      // Tavolinat shtese s'ndryshojne ketu; oret/statusin e tyre i ndjek vete databaza (trigger).
      include: RESERVATION_RESOURCE_IDS,
    });
    return ReservationMapper.toDomain(updated);
  }
}