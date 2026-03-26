import { Controller, Post, Param, ParseIntPipe, UseGuards, Req } from '@nestjs/common';
import { StreamsService } from './streams.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('streams')
@UseGuards(JwtAuthGuard)
export class StreamsController {
  constructor(private streamsService: StreamsService) {}

  @Post(':musicId')
  async play(
    @Req() req,
    @Param('musicId', ParseIntPipe) musicId: number,
  ) {
    return this.streamsService.registerPlay(req.user.id, musicId);
  }
}
