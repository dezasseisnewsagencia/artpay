import {
  Controller,
  Get,
  Post,
  Req,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFiles
} from "@nestjs/common";

import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { BeatsService } from "./beats.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("beats")
export class BeatsController {

  constructor(private beatsService: BeatsService) {}

  // =========================
  // MARKETPLACE
  // =========================

  @Get()
  getAllBeats() {
    return this.beatsService.getAllBeats();
  }

  // =========================
  // TRENDING BEATS
  // =========================

  @Get("trending")
  getTrendingBeats() {
    return this.beatsService.getTrendingBeats();
  }

  // =========================
  // MEUS BEATS
  // =========================

  @Get("my-beats")
  @UseGuards(JwtAuthGuard)
  getMyBeats(@Req() req) {
    return this.beatsService.getMyBeats(req.user.id);
  }

  // =========================
  // UPLOAD BEAT
  // =========================

  @Post("upload")
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: "beat", maxCount: 1 },
      { name: "cover", maxCount: 1 }
    ])
  )
  uploadBeat(
    @UploadedFiles() files,
    @Body() body,
    @Req() req
  ) {

    return this.beatsService.uploadBeat(
      body,
      files,
      req.user.id
    );

  }

}