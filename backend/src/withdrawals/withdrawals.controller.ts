import { Controller, Post, Body, UseGuards, Request, Get, Param, ParseIntPipe } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WithdrawalsService } from './withdrawals.service';

@Controller('withdrawals')
export class WithdrawalsController {
  constructor(private svc: WithdrawalsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  request(@Body('amount') amount: number, @Request() req: any) {
    return this.svc.requestWithdraw(req.user.id, amount);
  }

  // admin endpoint to list requests
  @UseGuards(JwtAuthGuard)
  @Get()
  list() {
    return this.svc.listRequests();
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/:status')
  update(@Param('id', ParseIntPipe) id: number, @Param('status') status: string) {
    const s = status.toUpperCase();
    if (s !== 'APPROVED' && s !== 'REJECTED') throw new Error('Invalid status');
    return this.svc.updateStatus(id, s as any);
  }
}
