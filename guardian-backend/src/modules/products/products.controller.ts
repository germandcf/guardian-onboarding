import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import type { Product } from './products.service';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(): Product[] {
    return this.productsService.obtenerTodos();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Product {
    return this.productsService.obtenerPorId(id);
  }
}
