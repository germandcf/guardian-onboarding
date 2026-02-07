import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  nombre: string;
}

@Injectable()
export class ProductsService {
  private readonly productos: Product[] = [
    { id: 1, nombre: 'Cuenta de Ahorros' },
    { id: 2, nombre: 'Tarjeta de Credito' },
    { id: 3, nombre: 'Bolsillo de Inversion' },
  ];

  obtenerTodos(): Product[] {
    return this.productos;
  }

  obtenerPorId(id: number): Product {
    const producto = this.productos.find((item) => item.id === id);
    if (!producto) {
      throw new NotFoundException(`No existe producto con id ${id}`);
    }

    return producto;
  }
}
