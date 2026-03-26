import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class LicensesService {

  constructor(private prisma: PrismaService) {}

  async getLicensesByBeat(beatId: number) {
    return this.prisma.beatLicense.findMany({
      where: { beatId }
    });
  }

  async purchaseLicense(userId: number, licenseId: number) {

    const license = await this.prisma.beatLicense.findUnique({
      where: { id: licenseId },
      include: { beat: true }
    });

    if (!license) {
      throw new NotFoundException("Licença não encontrada");
    }

    const artistAmount = license.price * 0.75;
    const platformAmount = license.price * 0.25;

    // pagar produtor
    await this.prisma.user.update({
      where: { id: license.beat.userId },
      data: {
        balance: {
          increment: artistAmount
        }
      }
    });

    // registrar transação do produtor
    await this.prisma.transaction.create({
      data: {
        userId: license.beat.userId,
        type: "CREDIT",
        amount: artistAmount,
        reason: `Venda de licença do beat: ${license.beat.title}`
      }
    });

    // registrar transação da plataforma
    await this.prisma.transaction.create({
      data: {
        userId: 1, // ID da conta da ArtPay (admin)
        type: "CREDIT",
        amount: platformAmount,
        reason: `Comissão ArtPay - licença do beat: ${license.beat.title}`
      }
    });

    // registrar compra
    return this.prisma.beatLicensePurchase.create({
      data: {
        userId,
        licenseId,
        beatId: license.beatId,
        amount: license.price
      }
    });
  }
}