import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../../../../../infrastructure/prisma/prisma.service";
import { OverlapQuery, ReservationFindRepository } from "../../../domain/repositories/reservation-find.repository";
import { ReservationEntity } from "../../../domain/entities/reservation.entity";
import { TransactionContext } from "../../../../../common/domain/transaction-context";
import { ReservationMapper } from "../mappers/reservation.mapper";
import {
  ReservationListFilter,
  ReservationListItem,
  ReservationSummaryCounts,
} from "../../../domain/read-models/reservation-list-item";
import { ReservationStatus } from "../../../domain/entities/reservation.entity";

const LIST_ITEM_INCLUDE = {
  customer: { select: { id: true, name: true, phone: true, email: true } },
  service: { select: { id: true, name: true } },
  resource: { select: { id: true, name: true, type: true } },
  employee: { select: { id: true, name: true } },
} satisfies Prisma.ReservationInclude;

@Injectable()
export class PrismaReservationFindRepository implements ReservationFindRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, tx?: TransactionContext): Promise<ReservationEntity | null> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    const raw = await client.reservation.findUnique({ where: { id } });
    return raw ? ReservationMapper.toDomain(raw) : null;
  }

  async findOverlapping(query: OverlapQuery, tx?: TransactionContext): Promise<ReservationEntity[]> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;

    const resourceOrEmployeeFilter: Prisma.ReservationWhereInput[] = [];
    if (query.employeeId) resourceOrEmployeeFilter.push({ employeeId: query.employeeId });
    if (query.resourceId) resourceOrEmployeeFilter.push({ resourceId: query.resourceId });

    if (resourceOrEmployeeFilter.length === 0) {
      return [];
    }

    const rows = await client.reservation.findMany({
      where: {
        OR: resourceOrEmployeeFilter,
        status: { not: "CANCELLED" },
        startTime: { lt: query.endTime },
        endTime: { gt: query.startTime },
      },
    });
    return rows.map(ReservationMapper.toDomain);
  }

  async findActiveByEmployeeBetween(employeeId: string, from: Date, to: Date): Promise<ReservationEntity[]> {
    const rows = await this.prisma.reservation.findMany({
      where: {
        employeeId,
        status: { not: "CANCELLED" },
        startTime: { lt: to },
        endTime: { gt: from },
      },
      orderBy: { startTime: "asc" },
    });
    return rows.map(ReservationMapper.toDomain);
  }

  async findAllByBusiness(
    businessId: string,
    from?: Date,
    to?: Date,
    limit = 20,
    offset = 0,
  ): Promise<{ reservations: ReservationEntity[]; total: number }> {
    const where = {
      businessId,
      ...(from || to
        ? {
            startTime: {
              ...(from ? { gte: from } : {}),
              ...(to ? { lte: to } : {}),
            },
          }
        : {}),
    };

    const [rows, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where,
        orderBy: { startTime: "asc" },
        take: limit,
        skip: offset,
      }),
      this.prisma.reservation.count({ where }),
    ]);

    return { reservations: rows.map(ReservationMapper.toDomain), total };
  }

  async findActiveSlotsByCustomer(
    customerId: string,
    businessId: string,
    tx?: TransactionContext,
  ): Promise<{ startTime: Date; endTime: Date }[]> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    return client.reservation.findMany({
      where: {
        customerId,
        businessId,
        status: { in: ["PENDING", "CONFIRMED"] },
        startTime: { gte: new Date() },
      },
      select: { startTime: true, endTime: true },
    });
  }

  async findConfirmedEndingBefore(date: Date): Promise<ReservationEntity[]> {
    const rows = await this.prisma.reservation.findMany({
      where: {
        status: "CONFIRMED",
        endTime: { lt: date },
      },
    });
    return rows.map(ReservationMapper.toDomain);
  }

  async listDetailed(filter: ReservationListFilter): Promise<{ items: ReservationListItem[]; total: number }> {
    const search = filter.search?.trim();

    const where: Prisma.ReservationWhereInput = {
      businessId: filter.businessId,
      ...(filter.from || filter.to
        ? { startTime: { ...(filter.from ? { gte: filter.from } : {}), ...(filter.to ? { lte: filter.to } : {}) } }
        : {}),
      ...(filter.statuses?.length ? { status: { in: filter.statuses } } : {}),
      ...(search
        ? {
            customer: {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { phone: { contains: search.replace(/\s+/g, "") } },
              ],
            },
          }
        : {}),
    };

    const [rows, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where,
        include: LIST_ITEM_INCLUDE,
        // id si renditje e dyte: faqosja (offset) mbetet e qendrueshme kur 2 rezervime kane te njejten ore.
        orderBy: [{ startTime: filter.order }, { id: "asc" }],
        take: filter.limit,
        skip: filter.offset,
      }),
      this.prisma.reservation.count({ where }),
    ]);

    const items: ReservationListItem[] = rows.map((row) => ({
      ...ReservationMapper.toDomain(row).toPersistence(),
      customer: row.customer,
      service: row.service,
      resource: row.resource,
      employee: row.employee,
    }));

    return { items, total };
  }

  async countSummary(
    businessId: string,
    todayStart: Date,
    todayEnd: Date,
    now: Date,
  ): Promise<ReservationSummaryCounts> {
    const today = { businessId, startTime: { gte: todayStart, lte: todayEnd } };

    const [todayCount, upcoming, inHouse, cancelledToday] = await Promise.all([
      this.prisma.reservation.count({ where: { ...today, status: { not: ReservationStatus.CANCELLED } } }),
      this.prisma.reservation.count({
        where: {
          businessId,
          startTime: { gte: now },
          status: { in: [ReservationStatus.PENDING, ReservationStatus.CONFIRMED] },
        },
      }),
      this.prisma.reservation.count({
        where: { businessId, status: ReservationStatus.CONFIRMED, startTime: { lte: now }, endTime: { gte: now } },
      }),
      this.prisma.reservation.count({ where: { ...today, status: ReservationStatus.CANCELLED } }),
    ]);

    return { today: todayCount, upcoming, inHouse, cancelledToday };
  }

  async findCurrentlyActive(businessId: string, at: Date): Promise<ReservationEntity[]> {
    const rows = await this.prisma.reservation.findMany({
      where: {
        businessId,
        status: "CONFIRMED",
        startTime: { lte: at },
        endTime: { gte: at },
      },
      orderBy: { startTime: "asc" },
    });
    return rows.map(ReservationMapper.toDomain);
  }

  async findActiveByCustomer(customerId: string, businessId: string): Promise<ReservationEntity[]> {
    const rows = await this.prisma.reservation.findMany({
      where: {
        customerId,
        businessId,
        status: { in: ["PENDING", "CONFIRMED"] },
        startTime: { gte: new Date() },
      },
      orderBy: { startTime: "asc" },
    });
    return rows.map(ReservationMapper.toDomain);
  }

  async findFirstAvailableEmployee(
    businessId: string,
    dayOfWeek: number,
    scheduleStartHHMM: string,
    scheduleEndHHMM: string,
    reservationStartTime: Date,
    reservationEndTime: Date,
    tx?: TransactionContext,
  ): Promise<string | null> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;

    // 1 QUERY: EXISTS kontrollon Schedule (employee punon KETE dite, ne KETE
    // interval), NOT EXISTS kontrollon qe s'ka Reservation qe perputhet.
    // random() shperndan ngarkesen mes disa employees te pershtatshem.
    const rows = await client.$queryRaw<{ id: string }[]>`
      SELECT e.id
      FROM employees e
      WHERE e.business_id = ${businessId}
        AND EXISTS (
          SELECT 1 FROM schedules s
          WHERE s.employee_id = e.id
            AND s.day = ${dayOfWeek}
            AND s.start_time <= ${scheduleStartHHMM}
            AND s.end_time >= ${scheduleEndHHMM}
        )
        AND NOT EXISTS (
          SELECT 1 FROM reservations r
          WHERE r.employee_id = e.id
            AND r.status != 'CANCELLED'
            AND r.start_time < ${reservationEndTime}
            AND r.end_time > ${reservationStartTime}
        )
      ORDER BY random()
      LIMIT 1
    `;

    return rows.length > 0 ? rows[0].id : null;
  }
}