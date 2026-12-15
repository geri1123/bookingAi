import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/prisma/prisma.service";
import { EmployeeEntity } from "../../domain/entities/employee.entity";
import { EmployeeCreateRepository } from "../../domain/repositories/employee-create.repository";
import { OutboxEventWriter } from "../../../../common/events/outbox-event-writer";
import { EventName } from "../../../../common/events/event-name.enum";

export interface CreateEmployeeInput {
  businessId: string;
  name: string;
  phone?: string;
}

@Injectable()
export class CreateEmployeeUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly employeeCreateRepo: EmployeeCreateRepository,
    private readonly outboxWriter: OutboxEventWriter,
  ) {}

  async execute(input: CreateEmployeeInput): Promise<EmployeeEntity> {
    const employee = EmployeeEntity.create(input);
    // Ne te njejtin transaction: ose ruhen te dyja (rreshti + eventi), ose asnjera.
    return this.prisma.$transaction(async (tx) => {
      const created = await this.employeeCreateRepo.create(employee, tx);
      await this.outboxWriter.write(
        EventName.EMPLOYEE_CREATED,
        employee.id,
        { businessId: employee.businessId, employeeId: employee.id },
        tx,
      );
      return created;
    });
  }
}