import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { CurrentUser, JwtPayload, Roles, BusinessContextGuard } from "@bookingai/auth";
import { CreateResourceDto } from "../dto/create-resource.dto";
import { UpdateResourceDto } from "../dto/update-resource.dto";
import { BulkCreateResourcesDto } from "../dto/bulk-create-resources.dto";
import { CreateResourceUseCase } from "../../application/use-cases/create-resource.use-case";
import { ListResourcesUseCase } from "../../application/use-cases/list-resources.use-case";
import { UpdateResourceUseCase } from "../../application/use-cases/update-resource.use-case";
import { DeleteResourceUseCase } from "../../application/use-cases/delete-resource.use-case";
import { BulkCreateResourcesUseCase } from "../../application/use-cases/bulk-create-resources.use-case";

@Controller("resources")
@UseGuards(BusinessContextGuard)
export class ResourceController {
  constructor(
    private readonly createResourceUseCase: CreateResourceUseCase,
    private readonly listResourcesUseCase: ListResourcesUseCase,
    private readonly updateResourceUseCase: UpdateResourceUseCase,
    private readonly deleteResourceUseCase: DeleteResourceUseCase,
    private readonly bulkCreateResourcesUseCase: BulkCreateResourcesUseCase,
  ) {}

  @Roles("OWNER", "MANAGER")
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateResourceDto, @CurrentUser() user: JwtPayload) {
    const resource = await this.createResourceUseCase.execute({ businessId: user.businessId!, ...dto });
    return { success: true, resource: resource.toPersistence() };
  }

  @Roles("OWNER", "MANAGER")
  @Post("bulk")
  @HttpCode(HttpStatus.CREATED)
  async bulkCreate(@Body() dto: BulkCreateResourcesDto, @CurrentUser() user: JwtPayload) {
    const resources = await this.bulkCreateResourcesUseCase.execute({ businessId: user.businessId!, ...dto });
    return { success: true, count: resources.length, resources: resources.map((r) => r.toPersistence()) };
  }

  @Get()
  async list(
    @CurrentUser() user: JwtPayload,
    @Query("page") page?: string,
  ) {
    const result = await this.listResourcesUseCase.execute({
      businessId: user.businessId!,
      page: page ? Number(page) : 1,
    });
    return { success: true, resources: result.items.map((r) => r.toPersistence()), total: result.total };
  }

  @Roles("OWNER", "MANAGER")
  @Put(":id")
  async update(@Param("id") id: string, @Body() dto: UpdateResourceDto, @CurrentUser() user: JwtPayload) {
    const resource = await this.updateResourceUseCase.execute({
      resourceId: id,
      businessId: user.businessId!,
      ...dto,
    });
    return { success: true, resource: resource.toPersistence() };
  }

  @Roles("OWNER", "MANAGER")
  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param("id") id: string, @CurrentUser() user: JwtPayload) {
    await this.deleteResourceUseCase.execute({ resourceId: id, businessId: user.businessId! });
  }
}