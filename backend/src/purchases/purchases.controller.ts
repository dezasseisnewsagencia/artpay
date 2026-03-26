import { Controller, Post, Body } from '@nestjs/common';
import { PurchasesService } from './purchases.service';

@Controller('purchases')
export class PurchasesController {
  constructor(private purchasesService: PurchasesService) {}

  @Post()
  async buyMusic(
    @Body('userId') userId: number,
    @Body('musicId') musicId: number,
  ) {
    return this.purchasesService.buyMusic(userId, musicId);
  }
}