import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async criar(dados: {
    name: string;
    description?: string;
    price: number;
    stock: number;
    companyId: string;
  }) {
    return await this.prisma.product.create({
      data: dados,
    });
  }

  async listarPorEmpresa(companyId: string) {
    return await this.prisma.product.findMany({
      where: { companyId },
    });
  }

  async buscarPorId(id: string) {
    return await this.prisma.product.findUnique({
      where: { id },
    });
  }
}
