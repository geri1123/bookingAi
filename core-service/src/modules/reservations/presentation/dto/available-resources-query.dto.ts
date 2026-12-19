import { IsDateString, IsEnum, IsInt, IsOptional, IsUUID, Max, Min } from "class-validator";
import { ResourceType } from "../../../resources/domain/entities/resource.entity";
import { MAX_ROOMS_PER_RESERVATION } from "../../domain/policies/table-assignment";

export class AvailableResourcesQueryDto {
  @IsDateString()
  startTime!: string;

  @IsDateString()
  endTime!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  partySize?: number;

  @IsOptional()
  @IsEnum(ResourceType)
  resourceType?: ResourceType;

  // Per 'partyFit': tavolinat e lidhura me kete sherbim (ose pa sherbim).
  @IsOptional()
  @IsUUID()
  serviceId?: string;

  // Hotel: sa dhoma do klienti (per 'partyFit').
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(MAX_ROOMS_PER_RESERVATION)
  rooms?: number;
}