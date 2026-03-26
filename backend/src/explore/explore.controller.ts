import { Controller, Get } from '@nestjs/common';
import { ExploreService } from './explore.service';

@Controller('explore')
export class ExploreController {
  constructor(private exploreService: ExploreService) {}

  @Get()
  async explore() {
    return this.exploreService.getAllMusics();
  }
}