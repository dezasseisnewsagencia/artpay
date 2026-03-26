import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';

const VALUE_PER_PLAY = 1; // 1 Kz por play
const ARTIST_PERCENT = 0.75;

@Injectable()
export class StreamsService {
  constructor(private prisma: PrismaService) {}

  async registerPlay(userId: number, musicId: number) {
    const music = await this.prisma.music.findUnique({
      where: { id: musicId },
      include: { artist: true },
    });

    if (!music) {
      throw new BadRequestException('Música não encontrada');
    }

    // 1️⃣ Registar play
    await this.prisma.stream.create({
      data: {
        userId,
        musicId,
      },
    });

    // 2️⃣ Calcular valores
    const artistAmount = VALUE_PER_PLAY * ARTIST_PERCENT;

    // 3️⃣ Registar receita do streaming
    await this.prisma.streamingRevenue.create({
      data: {
        musicId,
        amount: VALUE_PER_PLAY,
      },
    });

    // 4️⃣ Creditar saldo do artista
    await this.prisma.user.update({
      where: { id: music.userId },
      data: {
        balance: {
          increment: artistAmount,
        },
      },
    });

    return {
      message: 'Play registado com sucesso',
      credited: artistAmount,
    };
  }
}
