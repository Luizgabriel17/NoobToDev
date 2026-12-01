import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    const existente = await this.prisma.usuario.findUnique({
      where: { email },
      select: { id: true },
    });
    if (existente) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const senhaHash = await bcrypt.hash(dto.senha, 10);
    return this.prisma.usuario.create({
      data: { nome: dto.nome.trim(), email, senhaHash },
      select: this.publicSelect,
    });
  }

  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const usuario = await this.prisma.usuario.findUnique({
      where: { email },
      select: { ...this.publicSelect, senhaHash: true },
    });

    const senhaCorreta = usuario
      ? await bcrypt.compare(dto.senha, usuario.senhaHash)
      : false;

    if (!usuario || !senhaCorreta) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    const accessToken = await this.jwt.signAsync({
      sub: usuario.id,
      papel: usuario.papel,
    });

    const { senhaHash: _senhaHash, ...usuarioPublico } = usuario;
    return { accessToken, usuario: usuarioPublico };
  }

  async perfil(id: number) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: this.publicSelect,
    });
    if (!usuario) {
      throw new UnauthorizedException();
    }
    return usuario;
  }

  // Nunca devolva o hash da senha para o cliente
  private readonly publicSelect = {
    id: true,
    nome: true,
    email: true,
    xpTotal: true,
    papel: true,
  } satisfies Prisma.UsuarioSelect;
}