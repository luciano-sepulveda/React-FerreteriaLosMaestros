import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { actualizarEstadoPedido, crearPedido, listarPedidos } from './pedidoService';

vi.mock('./api', () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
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

  it('normaliza el listado usando los datos de usuario incluidos por el pedido', async () => {
    api.get.mockResolvedValue({
      data: [{
        id: 8,
        usuarioId: 4,
        usuarioNombre: 'Ana Pérez',
        usuarioCorreo: 'ana@example.cl',
        fechaCreacion: '2026-11-28T12:00:00',
        estado: 'PENDIENTE',
        total: 2500,
        direccionEntrega: 'Retiro en tienda',
        detalles: [{
          id: 15,
          productoId: 3,
          productoNombre: 'Martillo',
          cantidad: 2,
          precioUnitario: 1000,
          subtotal: 2000
        }]
      }]
    });

    await expect(listarPedidos([{
      id: 4,
      nombreCompleto: 'Ana Pérez',
      nombre: 'Nombre alternativo',
      correo: 'ana@example.cl'
    }])).resolves.toEqual([{
      id: 8,
      usuarioId: 4,
      usuarioNombre: 'Ana Pérez',
      usuarioCorreo: 'ana@example.cl',
      fechaCreacion: '2026-11-28T12:00:00',
      estado: 'PENDIENTE',
      total: 2500,
      direccionEntrega: 'Retiro en tienda',
      detalles: [{
        id: 15,
        productoId: 3,
        productoNombre: 'Martillo',
        cantidad: 2,
        precioUnitario: 1000,
        subtotal: 2000
      }],
      folio: 'PED-8',
      fecha: new Date('2026-11-28T12:00:00').toLocaleDateString('es-CL'),
      nombreCompleto: 'Ana Pérez',
      correo: 'ana@example.cl',
      totalPagar: 2500,
      tipoEntrega: 'retiro',
      esCotizacion: false,
      items: [{
        id: 3,
        nombre: 'Martillo',
        cantidad: 2,
        precio: 1000,
        subtotal: 2000
      }]
    }]);
  });

  it('actualiza el estado usando PATCH', async () => {
    api.patch.mockResolvedValue({ data: { id: 8, estado: 'CONFIRMADO' } });

    await expect(actualizarEstadoPedido(8, 'CONFIRMADO'))
      .resolves.toEqual({ id: 8, estado: 'CONFIRMADO' });
    expect(api.patch).toHaveBeenCalledWith('/pedidos/8/estado', { estado: 'CONFIRMADO' });
  });
});
