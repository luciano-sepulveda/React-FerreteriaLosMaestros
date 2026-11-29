import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { crearPedido } from './pedidoService';

vi.mock('./api', () => ({
  default: {
    post: vi.fn()
  }
}));

describe('pedidoService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('crea pedidos y devuelve el cuerpo de la respuesta', async () => {
    const pedido = { id: 8, detalles: [{ productoId: 1, cantidad: 2 }] };
    api.post.mockResolvedValue({ data: pedido });

    await expect(crearPedido(pedido)).resolves.toEqual(pedido);
    expect(api.post).toHaveBeenCalledWith('/pedidos', pedido);
  });
});
