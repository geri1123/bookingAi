import { HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { AppException } from "../../../../common/exceptions/app.exception";
import { OutboxEventWriter } from "../../../../common/events/outbox-event-writer";
import { EventName } from "../../../../common/events/event-name.enum";
import { ResourceEntity, ResourceType } from "../../domain/entities/resource.entity";
import { ResourceCreateRepository } from "../../domain/repositories/resource-create.repository";
import { ResourceErrorCode } from "../../domain/errors/resource-error-codes.enum";

export interface BulkCreateResourcesInput {
  businessId: string;
  namePrefix: string;
  from: number;
  to: number;
  type: ResourceType;
  capacity: number;
  serviceId?: string;
}

// Kufi per nje kerkese, qe nje gabim (p.sh. to: 100000) te mos krijoje mijera rreshta.
const MAX_BULK_RESOURCES = 200;

@Injectable()
export class BulkCreateResourcesUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly resourceCreateRepo: ResourceCreateRepository,
    private readonly outboxWriter: OutboxEventWriter,
  ) {}

  async execute(input: BulkCreateResourcesInput): Promise<ResourceEntity[]> {
    const count = input.to - input.from + 1;
    if (count < 1 || count > MAX_BULK_RESOURCES) {
      throw new AppException(
        ResourceErrorCode.INVALID_BULK_RANGE,
        { field: "to", min: 1, max: MAX_BULK_RESOURCES },
        HttpStatus.BAD_REQUEST,
      );
    }

    const resources: ResourceEntity[] = [];
    for (let n = input.from; n <= input.to; n++) {
      resources.push(
        ResourceEntity.create({
          businessId: input.businessId,
          name: `${input.namePrefix.trim()} ${n}`,
          type: input.type,
          capacity: input.capacity,
          serviceId: input.serviceId,
        }),
      );
    }

    // Te gjitha ose asnje: nese dicka deshton, s'mbeten gjysma dhomash te krijuara.
    return this.prisma.$transaction(async (tx) => {
      const created = await this.resourceCreateRepo.createMany(resources, tx);

      for (const r of created) {
        await this.outboxWriter.write(
          EventName.RESOURCE_CREATED,
          r.id,
          { businessId: r.businessId, resourceId: r.id },
          tx,
        );
      }

      return created;
    });
  }
}