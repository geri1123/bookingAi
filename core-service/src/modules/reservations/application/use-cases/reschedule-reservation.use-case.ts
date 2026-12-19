import { HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { AppException } from "../../../../common/exceptions/app.exception";
import { OutboxEventWriter } from "../../../../common/events/outbox-event-writer";
import { EventName } from "../../../../common/events/event-name.enum";

import { ReservationEntity } from "../../domain/entities/reservation.entity";
import { earliestAllowedStart } from "../../domain/policies/earliest-allowed-start";
import { ReservationErrorCode } from "../../domain/errors/reservation-error-codes.enum";
import { ReservationFindRepository } from "../../domain/repositories/reservation-find.repository";
import { ReservationUpdateRepository } from "../../domain/repositories/reservation-update.repository";

import { CustomerFindRepository } from "../../../customers/domain/repositories/customer-find.repository";
import { ServiceFindRepository } from "../../../services/domain/repositories/service-find.repository";
import { BusinessFindRepository } from "../../../business/domain/repositories/business-find.repository";

import { WorkingHoursCheckerService } from "../services/working-hours-checker.service";
import { NotificationRecipientsService } from "../services/notification-recipients.service";

export interface RescheduleReservationInput {
  reservationId: string;
  businessId: string;
  phone?: string;
  startTime: Date;
  endTime?: Date;
}

@Injectable()
export class RescheduleReservationUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reservationFindRepo: ReservationFindRepository,
    private readonly reservationUpdateRepo: ReservationUpdateRepository,
    private readonly customerFindRepo: CustomerFindRepository,
    private readonly serviceFindRepo: ServiceFindRepository,
    private readonly businessFindRepo: BusinessFindRepository,
    private readonly workingHoursChecker: WorkingHoursCheckerService,
    private readonly notificationRecipients: NotificationRecipientsService,
    private readonly outboxWriter: OutboxEventWriter,
  ) {}

  async execute(input: RescheduleReservationInput): Promise<ReservationEntity> {
    // Leximet qe s'varen nga slot-i mund te behen jashte transaksionit.
    const business = await this.businessFindRepo.findById(input.businessId);
    const notificationEmails = await this.notificationRecipients.resolveNotificationEmails(input.businessId);

    return this.prisma.$transaction(async (tx) => {
      // I njejti lock si te CreateReservationUseCase: create dhe reschedule
      // ne te njejtin biznes presin njera-tjetren, keshtu kontrolli i
      // overlap-it dhe update-i behen pa nderhyrje nga kerkesa te tjera.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${input.businessId})::bigint)`;

      // Rilexohet BRENDA lock-ut, qe te mos punojme me version te vjeter
      // (p.sh. dikush e anuloi/zhvendosi ndermjet).
      const reservation = await this.reservationFindRepo.findById(input.reservationId, tx);
      if (!reservation || reservation.businessId !== input.businessId) {
        throw new AppException(ReservationErrorCode.NOT_FOUND, { field: "reservationId" }, HttpStatus.NOT_FOUND);
      }

      const customer = await this.customerFindRepo.findById(reservation.customerId);
      if (input.phone && (!customer || customer.phone !== input.phone)) {
        throw new AppException(ReservationErrorCode.NOT_FOUND, { field: "reservationId" }, HttpStatus.NOT_FOUND);
      }

      const service = reservation.serviceId ? await this.serviceFindRepo.findById(reservation.serviceId) : null;

      const originalDurationMs = reservation.endTime.getTime() - reservation.startTime.getTime();
      const newEndTime =
        input.endTime ??
        (service?.duration
          ? new Date(input.startTime.getTime() + service.duration * 60_000)
          : new Date(input.startTime.getTime() + originalDurationMs));
      if (
        input.startTime.getTime() === reservation.startTime.getTime() &&
        newEndTime.getTime() === reservation.endTime.getTime()
      ) {
        throw new AppException(ReservationErrorCode.SAME_TIME_AS_CURRENT, { field: "startTime" }, HttpStatus.BAD_REQUEST);
      }

      if (reservation.employeeId || reservation.resourceIds.length > 0) {
        const overlapping = await this.reservationFindRepo.findOverlapping(
          {
            employeeId: reservation.employeeId,
            // Te gjitha tavolinat e grupit duhet te jene te lira ne oren e re, jo vetem kryesorja.
            resourceIds: reservation.resourceIds,
            startTime: input.startTime,
            endTime: newEndTime,
          },
          tx,
        );
        if (overlapping.some((r) => r.id !== reservation.id)) {
          throw new AppException(ReservationErrorCode.SLOT_TAKEN, { field: "startTime" }, HttpStatus.CONFLICT);
        }
      }

      if (reservation.employeeId && business) {
        const withinHours = await this.workingHoursChecker.isWithinWorkingHours(
          reservation.employeeId,
          input.startTime,
          newEndTime,
          business.timezone,
        );
        if (!withinHours) {
          throw new AppException(ReservationErrorCode.OUTSIDE_WORKING_HOURS, { field: "startTime" }, HttpStatus.CONFLICT);
        }
      }

      const previousStartTime = reservation.startTime;
      const previousEndTime = reservation.endTime;

      // Si te krijimi: hoteli pranon zhvendosjen per sonte edhe pas ores 14:00.
      reservation.reschedule(input.startTime, newEndTime, {
        earliestStart: earliestAllowedStart({
          pricingUnit: service?.pricingUnit,
          timeZone: business?.timezone ?? "UTC",
        }),
      });
      const updated = await this.reservationUpdateRepo.update(reservation, tx);

      // Outbox brenda te njejtit transaksion: ose ruhen te dyja, ose asnjera.
      await this.outboxWriter.write(
        EventName.RESERVATION_RESCHEDULED,
        updated.id,
        {
          reservationId: updated.id,
          businessId: input.businessId,
          businessName: business?.name ?? "",
          notificationEmails,
          customerName: customer?.name ?? "",
          customerPhone: customer?.phone ?? "",
          serviceName: service?.name ?? "",
          previousStartTime,
          previousEndTime,
          startTime: updated.startTime,
          endTime: updated.endTime,
          businessTimezone: business?.timezone ?? "UTC",
        },
        tx,
      );

      return updated;
    });
  }
}