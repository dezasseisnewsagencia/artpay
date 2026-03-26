import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { calculateSplit } from '../config/platform';

@Injectable()
export class PurchasesService {
  constructor(private prisma: PrismaService) {}

  async buyMusic(userId: number, musicId: number) {

    const music = await this.prisma.music.findUnique({
      where: { id: musicId }
    });

    if (!music) {
      throw new NotFoundException('Música não encontrada');
    }

    if (music.userId === userId) {
      throw new BadRequestException('Você não pode comprar sua própria música');
    }

    const { artistAmount, platformAmount } = calculateSplit(music.price);

    return this.prisma.$transaction(async (tx) => {

      const purchase = await tx.purchase.create({
        data: {
          userId,
          musicId,
          totalAmount: music.price,
          artistAmount,
          platformAmount
        },
        include: {
          music: true
        }
      });

      await tx.user.update({
        where: { id: music.userId },
        data: {
          balance: {
            increment: artistAmount
          }
        }
      });

      await tx.transaction.create({
        data: {
          userId: music.userId,
          type: 'CREDIT',
          amount: artistAmount,
          reason: `Venda da música ${music.title}`
        }
      });

      return purchase;
    });
  }

  async getHistory(userId: number) {
    return this.prisma.purchase.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { music: true },
    });
  }
}