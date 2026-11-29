import { describe, expect, it } from 'vitest';
import { crearProductoRequestDto } from './producto.dto';

describe('crearProductoRequestDto', () => {
  it('devuelve los campos exactos del contrato y normaliza los números', () => {
    expect(crearProductoRequestDto({
      nombre: 'Taladro',
      descripcion: 'Taladro eléctrico',
      categoria: 'Herramientas',
      precioVenta: '24990.50',
      stock: '8',
      imagenUrl: '/taladro.jpg',
      codigo: 'HER-001',
      stockMinimo: '3',
      marca: 'Marca local'
    })).toEqual({
      nombre: 'Taladro',
      descripcion: 'Taladro eléctrico',
      categoria: 'Herramientas',
      precio: 24990.5,
      stock: 8,
      imagenUrl: '/taladro.jpg',
      codigo: 'HER-001',
      stockMinimo: 3
    });
  });
});
