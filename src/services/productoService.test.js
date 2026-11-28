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

  it('lista productos y devuelve el cuerpo de la respuesta', async () => {
    const productos = [{ id: 1, nombre: 'Producto' }];
    api.get.mockResolvedValue({ data: productos });

    await expect(listarProductos()).resolves.toEqual(productos);
    expect(api.get).toHaveBeenCalledWith('/productos');
  });

  it('actualiza un producto y devuelve el cuerpo de la respuesta', async () => {
    const producto = { id: 1, stock: 5 };
    api.put.mockResolvedValue({ data: producto });

    await expect(actualizarProducto(1, { stock: 5 })).resolves.toEqual(producto);
    expect(api.put).toHaveBeenCalledWith('/productos/1', { stock: 5 });
  });
});
