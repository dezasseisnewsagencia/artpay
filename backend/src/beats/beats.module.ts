import { Module } from "@nestjs/common";
import { BeatsController } from "./beats.controller";
import { BeatsService } from "./beats.service";
import { PrismaService } from "../prisma/prisma.service";

@Module({
  controllers: [BeatsController],
  providers: [BeatsService, PrismaService],
})
export class BeatsModule {}