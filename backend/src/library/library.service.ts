import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LibraryService {
  constructor(private prisma: PrismaService) {}

  async getUserLibrary(userId: number) {
    const purchases = await this.prisma.purchase.findMany({
      where: {
        userId
      },
      include: {
        music: {
          include: {
            artist: true,
            category: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return purchases.map(p => p.music);
  }
}