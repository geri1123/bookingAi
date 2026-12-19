import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  Min,
  MinLength,
} from "class-validator";
import { MAX_ROOMS_PER_RESERVATION, MAX_TABLES_PER_RESERVATION } from "../../domain/policies/table-assignment";

export class CreateReservationDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  @Matches(/^\+?[0-9]{6,15}$/, { message: "phone duhet te jete numer valid (6-15 shifra, + opsionale)" })
  phone!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  // OPSIONALE tani — nese biznesi ka VETEM 1 service, sistemi e zgjedh vete.
  // Nese ka 2+, duhet dhene eksplicit (app-i/AI duhet ta zgjedhe).
  @IsOptional()
  @IsUUID()
  serviceId?: string;

  @IsOptional()
  @IsUUID()
  employeeId?: string;

  @IsOptional()
  @IsUUID()
  resourceId?: string;

  // Disa tavolina per nje grup (vetem nga dashboard-i; kanali publik i cakton automatikisht).
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(MAX_TABLES_PER_RESERVATION)
  @IsUUID(undefined, { each: true })
  resourceIds?: string[];

  @IsOptional()
  @IsInt()
  @Min(1)
  partySize?: number;

  // Hotel: sa dhoma do klienti per kete grup (p.sh. 2). Pa te: sa me pak dhoma qe i nxene.
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(MAX_ROOMS_PER_RESERVATION)
  rooms?: number;

  @IsDateString()
  startTime!: string; 

  @IsOptional()
  @IsDateString()
  endTime?: string; 
}