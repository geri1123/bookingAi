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

  async findFree(businessId: string, startTime: Date, endTime: Date, tx?: TransactionContext): Promise<ResourceEntity[]> {
    const client = (tx as Prisma.TransactionClient | undefined) ?? this.prisma;
    // reservation_resources mban TE GJITHA tavolinat e cdo rezervimi (edhe ato te bashkuara per grupe),
    // me oret dhe statusin e rezervimit (active = jo i anuluar).
    const rows = await client.resource.findMany({
      where: {
        businessId,
        reservationLinks: {
          none: { active: true, startTime: { lt: endTime }, endTime: { gt: startTime } },
        },
      },
      orderBy: { name: "asc" },
    });
    return rows.map(ResourceMapper.toDomain);
  }
}