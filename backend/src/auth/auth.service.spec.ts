import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // ===== REGISTO =====
  async register(data: RegisterDto) {
    const exists = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (exists) {
      throw new BadRequestException('Email já registado');
    }

    const hashed = await argon2.hash(data.password);

    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashed,
        role: data.role,
      },
    });

    return this.signToken(user.id);
  }

  // ===== LOGIN =====
  async login(data: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new BadRequestException('Credenciais inválidas');
    }

    const valid = await argon2.verify(user.password, data.password);

    if (!valid) {
      throw new BadRequestException('Credenciais inválidas');
    }

    return this.signToken(user.id);
  }

  // ===== JWT =====
  private signToken(userId: number) {
    return {
      access_token: this.jwtService.sign({ sub: userId }),
    };
  }
}
