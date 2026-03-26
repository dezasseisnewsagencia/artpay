import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ExploreService {
  constructor(private prisma: PrismaService) {}

  async getAllMusics() {
    return this.prisma.music.findMany({
      include: {
        artist: {
          select: {
            id: true,
            name: true
          }
        },
        category: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }
}