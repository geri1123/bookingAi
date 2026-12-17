import { Body, Controller, HttpCode, HttpStatus, Post, Res, Headers, Patch, UseGuards, UploadedFile, UseInterceptors, Get } from "@nestjs/common";
import { Response } from "express";
import { BusinessContextGuard, CurrentUser, JwtPayload, Roles } from "@bookingai/auth";
import { CreateBusinessDto } from "../dto/create-business.dto";
import { UpdateBusinessDto } from "../dto/update-business.dto";
import { CreateBusinessUseCase } from "../../application/use-cases/create-business.use-case";
import { UpdateBusinessUseCase } from "../../application/use-cases/update-business.use-case";
import { CookieService } from "../../../auth/infrastructure/http/cookie.service";
import { UpdateBusinessLocationDto } from "../dto/update-business-location.dto";
import { UploadedFileLike } from "../../../../infrastructure/cloudinary/cloudinary.service";
import { FileInterceptor } from "@nestjs/platform-express";
import { UpdateBusinessProfileImageUseCase } from "../../application/use-cases/update-bussines-profile-image.use-case";
import { UpdateBusinessLocationUseCase } from "../../application/use-cases/update-business-location.use-case";
import { GetBusinessMe } from "../../application/use-cases/get-business-me.use-case";
import { BusinessCreationEligibilityService } from "../../application/services/business-creation-eligibility.service";

@Controller("business")
export class BusinessController {
  constructor(
    private readonly createBusinessUseCase: CreateBusinessUseCase,
    private readonly updateBusinessUseCase: UpdateBusinessUseCase,
    private readonly updateProfileImageUseCase: UpdateBusinessProfileImageUseCase,
    private readonly updateLocationUseCase: UpdateBusinessLocationUseCase,
    private readonly getBusinessMeUseCase: GetBusinessMe,
    private readonly cookieService: CookieService,
    private readonly creationEligibility: BusinessCreationEligibilityService,
  ) {}

  // Frontend-i e therret para se te hape formen "Shto biznes", qe perdoruesi
  // te mos e plotesoje formen kot. Kontrolli i vertete behet perseri te create().
  @Get("creation-eligibility")
  async creationEligibilityCheck(@CurrentUser() user: JwtPayload) {
    const result = await this.creationEligibility.check(user.sub);
    return { success: true, ...result };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateBusinessDto,
    @CurrentUser() user: JwtPayload,
    @Res({ passthrough: true }) res: Response,
    @Headers("x-client-type") clientType?: string,
  ) {
    const rememberMe = user.rememberMe ?? false;

       const result = await this.createBusinessUseCase.execute({
      userId: user.sub,
      rememberMe,
      name: dto.name,
      type: dto.type,
      language: dto.language,
      email: dto.email,
      address: dto.address,
      timezone: dto.timezone,
    });
    const shouldAutoLogin = user.type === "pre-auth";

    if (!shouldAutoLogin) {
      return { success: true, businessId: result.businessId };
    }

    if (clientType === "mobile") {
      return {
        success: true,
        businessId: result.businessId,
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      };
    }

    this.cookieService.setAuthCookies(res, result.tokens, rememberMe);
    return { success: true, businessId: result.businessId };
  }

  @UseGuards(BusinessContextGuard)
  @Roles("OWNER", "MANAGER")
  @Patch()
  async update(@Body() dto: UpdateBusinessDto, @CurrentUser() user: JwtPayload) {
    const business = await this.updateBusinessUseCase.execute({
      businessId: user.businessId!,
      ...dto,
    });
    return { success: true, business: business.toPersistence() };
  }

  @UseGuards(BusinessContextGuard)
  @Roles("OWNER", "MANAGER")
  @Post("profile-image")
  @UseInterceptors(FileInterceptor("image", { limits: { fileSize: 5 * 1024 * 1024 } }))
  async uploadProfileImage(@UploadedFile() file: UploadedFileLike, @CurrentUser() user: JwtPayload) {
    const result = await this.updateProfileImageUseCase.execute({
      businessId: user.businessId!,
      file,
    });
    return { success: true, profileImageUrl: result.profileImageUrl };
  }

  @UseGuards(BusinessContextGuard)
  @Roles("OWNER", "MANAGER")
  @Patch("location")
  async updateLocation(@Body() dto: UpdateBusinessLocationDto, @CurrentUser() user: JwtPayload) {
    await this.updateLocationUseCase.execute({
      businessId: user.businessId!,
      latitude: dto.latitude,
      longitude: dto.longitude,
    });
    return { success: true };
  }

  @UseGuards(BusinessContextGuard)
  @Get("me")
  async getMe(@CurrentUser() user: JwtPayload) {
    return this.getBusinessMeUseCase.execute(user.businessId!, user.sub);
  }
}