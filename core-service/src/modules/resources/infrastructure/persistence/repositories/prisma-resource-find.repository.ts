import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../../infrastructure/prisma/prisma.service";
import { ResourceFindRepository } from "../../../domain/repositories/resource-find.repository";
import { ResourceEntity } from "../../../domain/entities/resource.entity";
import { ResourceMapper } from "../mappers/resource.mapper";
import { Prisma } from "@prisma/client";
import { TransactionContext } from "../../../../../common/domain/transaction-context";

@Injectable()
export class PrismaResourceFindRepository implements ResourceFindRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<ResourceEntity | null> {
    const raw = await this.prisma.resource.findUnique({ where: { id } });
    return raw ? ResourceMapper.toDomain(raw) : null;
  }

   async findAllByBusiness(
    businessId: string,
    params?: { skip?: number; take?: number }
  ): Promise<ResourceEntity[]> {
    const rows = await this.prisma.resource.findMany({
      where: { businessId },
      orderBy: { name: "asc" },
      skip: params?.skip,
      take: params?.take,
    });
    return rows.map(ResourceMapper.toDomain);
  }

  async countByBusiness(businessId: string): Promise<number> {
    return this.prisma.resource.count({ where: { businessId } });
  }

    async findFirstAvailable(
    businessId: string,
    startTime: Date,
    endTime: Date,
    minCapacity: number | undefined,
    serviceId: string | undefined,
    tx?: TransactionContext,
  ): Promise<ResourceEntity | null> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;

    // service_id NULL = tavoline/dhome e pergjithshme, vlen per cdo sherbim.
    // Renditja:
    //  1) ato te lidhura me kete sherbim, para te pergjithshmeve;
    //  2) me partySize: ato qe e nxene grupin, nga me e vogla (s'humbet tavolina 8-veshe per 2 veta);
    //     nese asnje s'e nxe (TABLE lejohet), merret me e madhja;
    //  3) pastaj rastesisht, qe ngarkesa te shperndahet.
    const rows = await client.$queryRaw<
      { id: string; businessId: string; name: string; type: string; capacity: number; serviceId: string | null }[]
    >`
      SELECT r.id, r.business_id AS "businessId", r.name, r.type, r.capacity, r.service_id AS "serviceId"
      FROM resources r
      WHERE r.business_id = ${businessId}
        ${minCapacity ? Prisma.sql`AND (r.type != 'ROOM' OR r.capacity >= ${minCapacity})` : Prisma.empty}
        ${serviceId ? Prisma.sql`AND (r.service_id = ${serviceId} OR r.service_id IS NULL)` : Prisma.empty}
        AND NOT EXISTS (
          SELECT 1 FROM reservations res
          WHERE res.resource_id = r.id
            AND res.status != 'CANCELLED'
            AND res.start_time < ${endTime}
            AND res.end_time > ${startTime}
        )
      ORDER BY
        (r.service_id IS NULL),
        ${minCapacity
          ? Prisma.sql`(r.capacity < ${minCapacity}), CASE WHEN r.capacity >= ${minCapacity} THEN r.capacity ELSE -r.capacity END,`
          : Prisma.empty}
        random()
      LIMIT 1
    `;
 
    if (rows.length === 0) return null;
 
    return ResourceMapper.toDomain(rows[0] as unknown as Parameters<typeof ResourceMapper.toDomain>[0]);
  }
}