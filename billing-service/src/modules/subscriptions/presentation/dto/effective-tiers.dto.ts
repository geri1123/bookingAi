import { ArrayMaxSize, IsArray, IsString } from "class-validator";

export class EffectiveTiersDto {
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  businessIds!: string[];
}