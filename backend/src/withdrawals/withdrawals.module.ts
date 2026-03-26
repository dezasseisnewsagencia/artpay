import { Module } from '@nestjs/common';
import { WithdrawalsService } from './withdrawals.service';
import { WithdrawalsController } from './withdrawals.controller';
import { PrismaModule } from '../prisma.module';
import { PrismaService } from '@prisma/prisma.service';

@Module({
  imports: [PrismaModule],
  providers: [WithdrawalsService, PrismaService],
  controllers: [WithdrawalsController],
})
export class WithdrawalsModule {}
