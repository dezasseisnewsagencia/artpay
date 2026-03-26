import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class BeatsService {

  constructor(private prisma: PrismaService) {}

  // =========================
  // LISTAR BEATS DO PRODUTOR
  // =========================

  async getMyBeats(userId: number) {

    return this.prisma.beat.findMany({
      where: {
        userId: userId
      },
      include: {
        licenses: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

  }

  // =========================
  // LISTAR TODOS OS BEATS
  // =========================

  async getAllBeats() {

    return this.prisma.beat.findMany({
      include: {
        producer: true,
        licenses: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

  }

  // =========================
  // TRENDING BEATS
  // =========================

  async getTrendingBeats() {

    return this.prisma.beat.findMany({
      include: {
        producer: true,
        licenses: true
      },
      orderBy: {
        createdAt: "desc"
      },
      take: 6
    });

  }

  // =========================
  // UPLOAD BEAT
  // =========================

  async uploadBeat(dto, files, userId: number) {

    const beatFile = files.beat[0];
    const coverFile = files.cover ? files.cover[0] : null;

    const beat = await this.prisma.beat.create({
      data: {
        title: dto.title,
        bpm: Number(dto.bpm),
        genre: dto.genre,

        fileUrl: beatFile.path,
        coverUrl: coverFile ? coverFile.path : null,

        userId: userId
      }
    });

    // =========================
    // CRIAR LICENÇAS AUTOMÁTICAS
    // =========================

    await this.prisma.beatLicense.createMany({
      data: [

        {
          beatId: beat.id,
          name: "Basic License",
          price: Number(dto.basicPrice)
        },

        {
          beatId: beat.id,
          name: "Premium License",
          price: Number(dto.premiumPrice)
        },

        {
          beatId: beat.id,
          name: "Exclusive License",
          price: Number(dto.exclusivePrice)
        }

      ]
    });

    return beat;

  }

}