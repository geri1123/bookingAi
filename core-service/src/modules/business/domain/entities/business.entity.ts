// src/modules/business/domain/entities/business.entity.ts
import { randomUUID } from "crypto";
import { AppException } from "../../../../common/exceptions/app.exception";
import { BusinessErrorCode } from "../errors/business-error-codes.enum";
import { HttpStatus } from "@nestjs/common";
import { isValidTimeZone } from "../../../../common/utils/time";

export enum BusinessType {
  RESTAURANT = "RESTAURANT",
  DENTIST = "DENTIST",
  CLINIC = "CLINIC",
  HOTEL = "HOTEL",
  SALON = "SALON",
  BARBERSHOP = "BARBERSHOP",
  SPA = "SPA",
  GYM = "GYM",
  BEAUTY_CLINIC = "BEAUTY_CLINIC",
  VETERINARY = "VETERINARY",
  CAR_WASH = "CAR_WASH",
  OTHER = "OTHER",
}

export enum BusinessLanguage {
  AL = "AL",
  EN = "EN",
  IT = "IT",
}

export enum BusinessStatus {
  ACTIVE = "ACTIVE",
  PENDING_SETUP = "PENDING_SETUP",
  SUSPENDED = "SUSPENDED",
  CLOSED = "CLOSED",
}

export interface BusinessProps {
  id: string;
  name: string;
  type: BusinessType;
  phone: string | null;
  email: string | null;
  address: string | null;
  language: BusinessLanguage;
  status: BusinessStatus;

  // TE REJA
  profileImageUrl: string | null;
  profileImagePublicId: string | null;
  latitude: number | null;
  longitude: number | null;

  // IANA timezone identifier (p.sh. "Europe/Tirane", "America/New_York").
  // Llogaritet automatikisht nga koordinatat; "UTC" derisa te vendoset lokacioni.
  timezone: string;

  createdAt: Date;
  updatedAt: Date;
}

export interface NewBusinessProps {
  name: string;
  type: BusinessType;
  language: BusinessLanguage;
  phone?: string | null;
  email:string;
  address?: string | null;

  profileImageUrl?: string | null;
  profileImagePublicId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  // Timezone-i i browser-it ne momentin e krijimit (p.sh. "Europe/Tirane").
  timezone?: string | null;
}
const MIN_NAME_LENGTH = 2;
const DEFAULT_TIMEZONE = "UTC";

export class BusinessEntity {
  private constructor(private props: BusinessProps) {}

  static create(props: NewBusinessProps): BusinessEntity {
  BusinessEntity.validateName(props.name);

  const now = new Date();

  return new BusinessEntity({
    id: randomUUID(),
    name: props.name.trim(),
    type: props.type,
    phone: props.phone ?? null,
    email: props.email ?? null,
    address: props.address ?? null,
    language: props.language,
    status: BusinessStatus.PENDING_SETUP,

    profileImageUrl: props.profileImageUrl ?? null,
    profileImagePublicId: props.profileImagePublicId ?? null,
    latitude: props.latitude ?? null,
    longitude: props.longitude ?? null,

    // 1) nga lokacioni ne harte (me i sakti), 2) nga browser-i i pronarit, 3) UTC.
    // Kur me vone vendoset lokacioni, updateLocation() e rillogarit nga harta.
    timezone:
      props.latitude != null && props.longitude != null
        ? BusinessEntity.lookupTimezone(props.latitude, props.longitude)
        : props.timezone && isValidTimeZone(props.timezone)
          ? props.timezone
          : DEFAULT_TIMEZONE,

    createdAt: now,
    updatedAt: now,
  });
}
  static reconstitute(props: BusinessProps): BusinessEntity {
    return new BusinessEntity(props);
  }

  private static validateName(name: string): void {
    if (!name || name.trim().length < MIN_NAME_LENGTH) {
      throw new AppException(
        BusinessErrorCode.INVALID_NAME,
        { field: "name", min: MIN_NAME_LENGTH },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
  activate():void{
    if(this.props.status===BusinessStatus.PENDING_SETUP){
      this.props.status=BusinessStatus.ACTIVE;
      this.props.updatedAt=new Date();
    }
  }
    updateDetails(props: {
    name?: string;
    type?: BusinessType;
    language?: BusinessLanguage;
    phone?: string | null;
    email?: string;
    address?: string | null;
  }): void {
    if (props.name !== undefined) {
      BusinessEntity.validateName(props.name);
      this.props.name = props.name.trim();
    }
    if (props.type !== undefined) this.props.type = props.type;
    if (props.language !== undefined) this.props.language = props.language;
    if (props.phone !== undefined) this.props.phone = props.phone;
    if (props.email !== undefined) this.props.email = props.email;
    if (props.address !== undefined) this.props.address = props.address;
    this.props.updatedAt = new Date();
  }
  updateProfileImage(url: string, publicId: string): void {
  this.props.profileImageUrl = url;
  this.props.profileImagePublicId = publicId;
  this.props.updatedAt = new Date();
}

removeProfileImage(): void {
  this.props.profileImageUrl = null;
  this.props.profileImagePublicId = null;
  this.props.updatedAt = new Date();
}

updateLocation(latitude: number, longitude: number): void {
  BusinessEntity.validateCoordinates(latitude, longitude);
  this.props.latitude = latitude;
  this.props.longitude = longitude;
  this.props.timezone = BusinessEntity.lookupTimezone(latitude, longitude);
  this.props.updatedAt = new Date();
}

private static validateCoordinates(lat: number, lng: number): void {
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    throw new AppException(
      BusinessErrorCode.INVALID_LOCATION,
      { field: "location" },
      HttpStatus.BAD_REQUEST,
    );
  }
}


private static lookupTimezone(lat: number, lng: number): string {
  try {
   
    const { find } = require("geo-tz") as { find: (lat: number, lng: number) => string[] };
    const zones = find(lat, lng);
    return zones[0] ?? DEFAULT_TIMEZONE;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}
  get id() { return this.props.id; }
  get name() { return this.props.name; }
  get type() { return this.props.type; }
  get phone() { return this.props.phone; }
  get email() { return this.props.email; }
  get address() { return this.props.address; }
  get language() { return this.props.language; }
  get status() { return this.props.status; }
  get createdAt() { return this.props.createdAt; }
  get updatedAt() { return this.props.updatedAt; }
get profileImageUrl() { return this.props.profileImageUrl; }
get profileImagePublicId() { return this.props.profileImagePublicId; }
get latitude() { return this.props.latitude; }
get longitude() { return this.props.longitude; }
get timezone() { return this.props.timezone; }
  toPersistence(): BusinessProps {
    return { ...this.props };
  }
}