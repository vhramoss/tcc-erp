import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // Rota para cadastrar produto
  @Post()
  async create(@Body() dados: any) {
    return await this.productsService.criar(dados);
  }

  // Rota para listar produtos de uma empresa
  @Get('company/:companyId')
  async listByCompany(@Param('companyId') companyId: string) {
    return await this.productsService.listarPorEmpresa(companyId);
  }

  // Rota para ver detalhes de um produto
  async findOne(@Param('id') id: string) {
    return await this.productsService.buscarPorId(id);
  }
}
