import {
  Controller,
  Post,
  Body,
  Get,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() dados: any) {
    return this.usersService.criar(dados);
  }

  @Get()
  async findAll() {
    return this.usersService.listarTodos();
  }

  @Post('login')
  async login(@Body() corpo: any) {
    const usuario = await this.usersService.validarUsuario(
      corpo.email,
      corpo.password,
    );

    if (!usuario) {
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    return {
      message: 'Login realizado com sucesso!',
      usuario,
    };
  }
}
