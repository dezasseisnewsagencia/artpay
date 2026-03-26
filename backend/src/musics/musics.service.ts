import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MusicsService {
  constructor(private readonly prisma: PrismaService) {}

  async createMusic(data: {
    title: string;
    fileUrl: string;
    coverUrl?: string;
    price: number;
    categoryId: number;
    userId: number;
  }) {
    if (data.price < 0) {
      throw new BadRequestException('Preço inválido');
    }

    return this.prisma.music.create({
      data: {
        title: data.title,
        fileUrl: data.fileUrl,
        coverUrl: data.coverUrl,
        price: data.price,
        categoryId: data.categoryId,
        userId: data.userId,
      },
    });
  }

  async listAll() {
    return this.prisma.music.findMany({
      include: {
        artist: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
