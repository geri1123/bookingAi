import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query, UseGuards } from "@nestjs/common";
import { CurrentUser, JwtPayload, BusinessContextGuard } from "@bookingai/auth";
import { ListReservationsUseCase } from "../../application/use-cases/list-reservations.use-case";
import { CancelReservationUseCase } from "../../application/use-cases/cancel-reservation.use-case";
import { GetReservationsSummaryUseCase } from "../../application/use-cases/get-reservations-summary.use-case";
import { CreateReservationUseCase } from "../../application/use-cases/create-reservation.use-case";
import { CreateReservationDto } from "../dto/create-reservation.dto";
import { ReservationFindRepository } from "../../domain/repositories/reservation-find.repository";
import { ReservationStatus } from "../../domain/entities/reservation.entity";

const VALID_STATUSES = new Set<string>(Object.values(ReservationStatus));

// "CONFIRMED,PENDING" -> [CONFIRMED, PENDING]; vlerat e panjohura injorohen.
function parseStatuses(raw?: string): ReservationStatus[] | undefined {
  if (!raw) return undefined;
  const statuses = raw
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter((s) => VALID_STATUSES.has(s)) as ReservationStatus[];
  return statuses.length ? statuses : undefined;
}

function parseDate(raw?: string): Date | undefined {
  if (!raw) return undefined;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

// Endpoint PER STAFIN E BIZNESIT (owner/manager/staff) — kerkon JWT + businessId,
// per me pare/anulu rezervimet nga dashboard-i, ndryshe nga PublicReservationController.
@Controller("reservations")
@UseGuards(BusinessContextGuard)
export class ReservationController {
  constructor(
    private readonly listReservationsUseCase: ListReservationsUseCase,
    private readonly cancelReservationUseCase: CancelReservationUseCase,
    private readonly getReservationsSummaryUseCase: GetReservationsSummaryUseCase,
    private readonly createReservationUseCase: CreateReservationUseCase,
    private readonly reservationFindRepo: ReservationFindRepository,
  ) {}

  // Rezervim i shtuar me dore nga stafi (telefonate ose klient qe erdhi direkt).
  // E njejta logjike si kanali publik (orari, mbivendosjet, caktimi automatik i stafit/dhomes),
  // por pa limitin e 3 rezervimeve aktive dhe me mundesi regjistrimi deri 24 ore mbrapa.
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateReservationDto, @CurrentUser() user: JwtPayload) {
       const reservation = await this.createReservationUseCase.execute({
      businessId: user.businessId!,
      name: dto.name,
      phone: dto.phone,
      email: dto.email,
      serviceId: dto.serviceId,
      employeeId: dto.employeeId,
      resourceId: dto.resourceId,
      resourceIds: dto.resourceIds,
      partySize: dto.partySize,
      rooms: dto.rooms,
      startTime: new Date(dto.startTime),
      endTime: dto.endTime ? new Date(dto.endTime) : undefined,
      createdByStaff: true,
    });

    return { success: true, reservation: reservation.toPersistence() };
  }

  // GET /reservations?from=&to=&status=CONFIRMED,PENDING&search=arben&order=desc&limit=20&offset=0
  // startTime/endTime kthehen NE UTC — frontend-i i formaton ne oren e biznesit (businessTimezone).
  @Get()
  async list(
    @CurrentUser() user: JwtPayload,
    @Query("from") from?: string,
    @Query("to") to?: string,
    @Query("status") status?: string,
    @Query("search") search?: string,
    @Query("order") order?: string,
    @Query("limit") limit?: string,
    @Query("offset") offset?: string,
  ) {
    const result = await this.listReservationsUseCase.execute({
      businessId: user.businessId!,
      from: parseDate(from),
      to: parseDate(to),
      statuses: parseStatuses(status),
      search: search || undefined,
      order: order === "desc" ? "desc" : "asc",
      limit: limit ? Number(limit) || undefined : undefined,
      offset: offset ? Number(offset) || undefined : undefined,
    });

    return { success: true, ...result };
  }

  // Numrat per kartat lart: sot, ne vazhdim, brenda tani, anuluar sot.
  @Get("summary")
  async summary(@CurrentUser() user: JwtPayload) {
    const result = await this.getReservationsSummaryUseCase.execute(user.businessId!);
    return { success: true, ...result };
  }

  // "Kush eshte ende mysafir TANI" — ndryshe nga list() (filtron sipas
  // startTime), kjo kap sakte qendrime shume-ditore te filluara me pare
  // (p.sh. hotel: check-in dje, check-out neser — ende "aktiv" sot).
  @Get("checked-in")
  async checkedIn(@CurrentUser() user: JwtPayload) {
    const reservations = await this.reservationFindRepo.findCurrentlyActive(user.businessId!, new Date());
    return {
      success: true,
      reservations: reservations.map((r) => r.toPersistence()),
    };
  }

  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  async cancel(@Param("id") id: string, @CurrentUser() user: JwtPayload) {
    const reservation = await this.cancelReservationUseCase.execute({
      reservationId: id,
      businessId: user.businessId!,
    });
    return { success: true, reservation: reservation.toPersistence() };
  }
}