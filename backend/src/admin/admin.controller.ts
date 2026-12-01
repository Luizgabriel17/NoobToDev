import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Papel } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt.strategy';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import {
  CreateDesafioDto,
  CreateLicaoDto,
  CreateLinguagemDto,
  CreateModuloDto,
  CreateTrilhaDto,
  UpdateDesafioDto,
  UpdateLicaoDto,
  UpdateLinguagemDto,
  UpdateModuloDto,
  UpdateTrilhaDto,
} from './dto/admin.dto';
import { AdminService } from './admin.service';

const idPipe = new ParseIntPipe({
  exceptionFactory: () =>
    new BadRequestException('O id deve ser um número inteiro.'),
});

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Papel.ADMIN)
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('linguagens')
  async listarLinguagens() {
    return this.admin.listarLinguagens();
  }

  @Get('linguagens/:id')
  async buscarLinguagem(@Param('id', idPipe) id: number) {
    return this.admin.buscarLinguagem(id);
  }

  @Post('linguagens')
  async criarLinguagem(@Body() dto: CreateLinguagemDto) {
    return this.admin.criarLinguagem(dto);
  }

  @Patch('linguagens/:id')
  async atualizarLinguagem(
    @Param('id', idPipe) id: number,
    @Body() dto: UpdateLinguagemDto,
  ) {
    return this.admin.atualizarLinguagem(id, dto);
  }

  @Delete('linguagens/:id')
  async excluirLinguagem(@Param('id', idPipe) id: number) {
    return this.admin.excluirLinguagem(id);
  }

  @Get('trilhas')
  async listarTrilhas() {
    return this.admin.listarTrilhas();
  }

  @Get('trilhas/:id')
  async buscarTrilha(@Param('id', idPipe) id: number) {
    return this.admin.buscarTrilha(id);
  }

  @Post('trilhas')
  async criarTrilha(@Body() dto: CreateTrilhaDto) {
    return this.admin.criarTrilha(dto);
  }

  @Patch('trilhas/:id')
  async atualizarTrilha(
    @Param('id', idPipe) id: number,
    @Body() dto: UpdateTrilhaDto,
  ) {
    return this.admin.atualizarTrilha(id, dto);
  }

  @Delete('trilhas/:id')
  async excluirTrilha(@Param('id', idPipe) id: number) {
    return this.admin.excluirTrilha(id);
  }

  @Get('modulos')
  async listarModulos() {
    return this.admin.listarModulos();
  }

  @Get('modulos/:id')
  async buscarModulo(@Param('id', idPipe) id: number) {
    return this.admin.buscarModulo(id);
  }

  @Post('modulos')
  async criarModulo(@Body() dto: CreateModuloDto) {
    return this.admin.criarModulo(dto);
  }

  @Patch('modulos/:id')
  async atualizarModulo(
    @Param('id', idPipe) id: number,
    @Body() dto: UpdateModuloDto,
  ) {
    return this.admin.atualizarModulo(id, dto);
  }

  @Delete('modulos/:id')
  async excluirModulo(@Param('id', idPipe) id: number) {
    return this.admin.excluirModulo(id);
  }

  @Get('licoes')
  async listarLicoes() {
    return this.admin.listarLicoes();
  }

  @Get('licoes/:id')
  async buscarLicao(@Param('id', idPipe) id: number) {
    return this.admin.buscarLicao(id);
  }

  @Post('licoes')
  async criarLicao(@Body() dto: CreateLicaoDto) {
    return this.admin.criarLicao(dto);
  }

  @Patch('licoes/:id')
  async atualizarLicao(
    @Param('id', idPipe) id: number,
    @Body() dto: UpdateLicaoDto,
  ) {
    return this.admin.atualizarLicao(id, dto);
  }

  @Delete('licoes/:id')
  async excluirLicao(@Param('id', idPipe) id: number) {
    return this.admin.excluirLicao(id);
  }

  @Get('desafios')
  async listarDesafios() {
    return this.admin.listarDesafios();
  }

  @Get('desafios/:id')
  async buscarDesafio(@Param('id', idPipe) id: number) {
    return this.admin.buscarDesafio(id);
  }

  @Post('desafios')
  async criarDesafio(@Body() dto: CreateDesafioDto) {
    return this.admin.criarDesafio(dto);
  }

  @Patch('desafios/:id')
  async atualizarDesafio(
    @Param('id', idPipe) id: number,
    @Body() dto: UpdateDesafioDto,
  ) {
    return this.admin.atualizarDesafio(id, dto);
  }

  @Delete('desafios/:id')
  async excluirDesafio(@Param('id', idPipe) id: number) {
    return this.admin.excluirDesafio(id);
  }
}
