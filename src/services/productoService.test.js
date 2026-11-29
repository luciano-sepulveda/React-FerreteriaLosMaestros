import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { actualizarProducto, listarProductos } from './productoService';

vi.mock('./api', () => ({
  default: {
    get: vi.fn(),
    put: vi.fn()
  }
}));

describe('productoService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normaliza el precio decimal, stock e imagen de los productos de la API', async () => {
    const productos = [{
      id: 1,
      nombre: 'Producto',
      categoria: 'Herramientas',
      precio: '1234.50',
      stock: '8',
      imagenUrl: '/producto.jpg'
    }];
    api.get.mockResolvedValue({ data: productos });

    await expect(listarProductos()).resolves.toEqual([{
      ...productos[0],
      precio: 1234.5,
      precioVenta: 1234.5,
      stock: 8,
      stockMinimo: 0
    }]);
    expect(api.get).toHaveBeenCalledWith('/productos');
  });

  it('actualiza un producto y devuelve el cuerpo de la respuesta', async () => {
    const producto = { id: 1, stock: 5 };
    api.put.mockResolvedValue({ data: producto });

    await expect(actualizarProducto(1, { stock: 5 })).resolves.toEqual({
      ...producto,
      nombre: '',
      categoria: '',
      precio: 0,
      precioVenta: 0,
      stockMinimo: 0,
      imagenUrl: ''
    });
    expect(api.put).toHaveBeenCalledWith('/productos/1', { stock: 5 });
  });
});
