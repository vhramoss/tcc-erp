import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt'; // Decodificador de senha dentro do Banco

// modelo de dado a ser recebido para trabalhar dentro do injetável
interface CriarUsuarioDto {
  name: string;
  email: string;
  password: string;
  companyId: string;
}

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async criar(dados: CriarUsuarioDto) {
    const salt = await bcrypt.genSalt();
    const senhaCriptografada = await bcrypt.hash(dados.password, salt);
    return await this.prisma.user.create({
      data: {
        name: dados.name,
        email: dados.email,
        password: senhaCriptografada,
        companyId: dados.companyId,
      },
    });
  }
  async validarUsuario(email: string, senhaDigitada: string) {
    // 1. Busca o usuário pelo e-mail
    const usuario = await this.prisma.user.findUnique({
      where: { email },
    });
    // 2. Se o usuário não existir, retorna nulo
    if (!usuario) {
      return null;
    }
    // 3. O bcrypt compara a senha digitada com a criptografada do banco
    const senhaBate = await bcrypt.compare(senhaDigitada, usuario.password);
    if (senhaBate) {
      // Retornamos o usuário sem a senha por segurança
      const { password: _password, ...result } = usuario;
      return result;
    }

    return null;
  }

  //função assíncrona para nao travar a fila de execução, sempre vem com um await
  async listarTodos() {
    return await this.prisma.user.findMany();
  }
}
