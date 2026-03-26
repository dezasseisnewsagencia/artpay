import { Controller, Get, Post, Param, Req, UseGuards } from "@nestjs/common";
import { LicensesService } from "./licenses.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("licenses")
export class LicensesController {

  constructor(private licensesService: LicensesService) {}

  @Get(":beatId")
  getLicenses(@Param("beatId") beatId: string) {
    return this.licensesService.getLicensesByBeat(Number(beatId));
  }

  @UseGuards(JwtAuthGuard)
  @Post("purchase/:licenseId")
  purchase(@Req() req, @Param("licenseId") licenseId: string) {
    return this.licensesService.purchaseLicense(
      req.user.id,
      Number(licenseId)
    );
  }
}