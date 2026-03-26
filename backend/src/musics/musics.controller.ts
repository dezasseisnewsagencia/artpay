import { Controller, Post, Get, Body, Req, UseGuards } from '@nestjs/common';
import { MusicsService } from './musics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('musics')
export class MusicsController {
  constructor(private readonly musicsService: MusicsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() body: any, @Req() req: any) {
    return this.musicsService.createMusic({
      title: body.title,
      fileUrl: body.fileUrl,
      coverUrl: body.coverUrl,
      price: body.price,
      categoryId: body.categoryId,
      userId: req.user.sub,
    });
  }

  @Get()
  async list() {
    return this.musicsService.listAll();
  }
}
