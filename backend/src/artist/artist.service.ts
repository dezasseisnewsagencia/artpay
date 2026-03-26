import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ArtistService {
  constructor(private prisma: PrismaService) {}

  async getArtistDashboard(userId: number) {

    const totalMusics = await this.prisma.music.count({
      where: {
        userId
      }
    });

    const totalSales = await this.prisma.purchase.count({
      where: {
        music: {
          userId
        }
      }
    });

    const totalStreams = await this.prisma.stream.count({
      where: {
        music: {
          userId
        }
      }
    });

    const revenue = await this.prisma.purchase.aggregate({
      where: {
        music: {
          userId
        }
      },
      _sum: {
        artistAmount: true
      }
    });

    const recentSales = await this.prisma.purchase.findMany({
      where: {
        music: {
          userId
        }
      },
      include: {
        music: true,
        user: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 5
    });

    return {
      totalMusics,
      totalSales,
      totalStreams,
      revenue: revenue._sum.artistAmount || 0,
      recentSales
    };
  }
}