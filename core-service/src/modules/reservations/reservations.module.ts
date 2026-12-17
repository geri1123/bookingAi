import { Module } from "@nestjs/common";

import { ReservationCreateRepository } from "./domain/repositories/reservation-create.repository";
import { ReservationFindRepository } from "./domain/repositories/reservation-find.repository";
import { ReservationUpdateRepository } from "./domain/repositories/reservation-update.repository";
import { PrismaReservationCreateRepository } from "./infrastructure/persistence/repositories/prisma-reservation-create.repository";
import { PrismaReservationFindRepository } from "./infrastructure/persistence/repositories/prisma-reservation-find.repository";
import { PrismaReservationUpdateRepository } from "./infrastructure/persistence/repositories/prisma-reservation-update.repository";

import { CreateReservationUseCase } from "./application/use-cases/create-reservation.use-case";
import { CheckAvailabilityUseCase } from "./application/use-cases/check-availability.use-case";
import { CheckResourceAvailabilityUseCase } from "./application/use-cases/check-resource-availability.use-case";
import { CancelReservationUseCase } from "./application/use-cases/cancel-reservation.use-case";
import { ListReservationsUseCase } from "./application/use-cases/list-reservations.use-case";
import { FindCustomerReservationsUseCase } from "./application/use-cases/find-customer-reservations.use-case";
import { RescheduleReservationUseCase } from "./application/use-cases/reschedule-reservation.use-case";

import { WorkingHoursCheckerService } from "./application/services/working-hours-checker.service";
import { EmployeeAutoAssignService } from "./application/services/employee-auto-assign.service";
import { ResourceAutoAssignService } from "./application/services/resource-auto-assign.service";
import { NotificationRecipientsService } from "./application/services/notification-recipients.service";
import { ReservationCompletionCheckerService } from "./application/services/reservation-completion-checker.service";
import { GetReservationsSummaryUseCase } from "./application/use-cases/get-reservations-summary.use-case";
import { PublicReservationController } from "./presentation/controllers/public-reservation.controller";
import { ReservationController } from "./presentation/controllers/reservation.controller";

import { CustomersModule } from "../customers/customers.module";
import { ServicesModule } from "../services/services.module";
import { EmployeesModule } from "../employees/employee.module";
import { SchedulesModule } from "../schedules/schedules.module";
import { ResourcesModule } from "../resources/resources.module";
import { BusinessModule } from "../business/bussines.module";
import { UsersModule } from "../users/users.module";

@Module({
  imports: [CustomersModule, ServicesModule, EmployeesModule, SchedulesModule, ResourcesModule, BusinessModule, UsersModule],
  controllers: [PublicReservationController, ReservationController],
  providers: [
    { provide: ReservationCreateRepository, useClass: PrismaReservationCreateRepository },
    { provide: ReservationFindRepository, useClass: PrismaReservationFindRepository },
    { provide: ReservationUpdateRepository, useClass: PrismaReservationUpdateRepository },
    WorkingHoursCheckerService,
    EmployeeAutoAssignService,
    ResourceAutoAssignService,
    NotificationRecipientsService,
    ReservationCompletionCheckerService,
    CreateReservationUseCase,
    CheckAvailabilityUseCase,
    CheckResourceAvailabilityUseCase,
    CancelReservationUseCase,
    ListReservationsUseCase,
    FindCustomerReservationsUseCase,
    RescheduleReservationUseCase,
    GetReservationsSummaryUseCase
  ],
  exports: [ReservationFindRepository],
})
export class ReservationsModule {}