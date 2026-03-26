import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  async getPlatformStats() {

    const totalUsers = await this.prisma.user.count();

    const totalMusics = await this.prisma.music.count();

    const totalPurchases = await this.prisma.purchase.count();

    const totalStreams = await this.prisma.stream.count();

    const revenue = await this.prisma.purchase.aggregate({
      _sum: {
        totalAmount: true,
        artistAmount: true,
        platformAmount: true
      }
    });

    return {
      users: totalUsers,
      musics: totalMusics,
      purchases: totalPurchases,
      streams: totalStreams,
      totalRevenue: revenue._sum.totalAmount || 0,
      artistRevenue: revenue._sum.artistAmount || 0,
      platformRevenue: revenue._sum.platformAmount || 0
    };
  }
}