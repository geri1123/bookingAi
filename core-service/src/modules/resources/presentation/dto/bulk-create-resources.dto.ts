import { IsEnum, IsInt, IsOptional, IsString, Max, Min, MinLength } from "class-validator";
import { ResourceType } from "../../domain/entities/resource.entity";

// Krijon shume resources me nje kerkese, me emra te numeruar:
// { namePrefix: "Dhoma", from: 101, to: 150 } -> "Dhoma 101", "Dhoma 102", ... "Dhoma 150"
export class BulkCreateResourcesDto {
  @IsString()
  @MinLength(1)
  namePrefix!: string;

  @IsInt()
  @Min(0)
  from!: number;

  @IsInt()
  @Min(0)
  to!: number;

  @IsEnum(ResourceType)
  type!: ResourceType;

  @IsInt()
  @Min(1)
  capacity!: number;

  @IsOptional()
  @IsString()
  serviceId?: string;
}