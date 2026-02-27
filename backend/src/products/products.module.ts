import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PrismaModule } from '../prisma.module';

@Module({
  imports: [PrismaModule], // Importa o Prisma para o Service conseguir usar o banco
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
