import { describe, expect, it } from 'vitest';
import { crearPedidoRequestDto } from './pedido.dto';

describe('crearPedidoRequestDto', () => {
  it('convierte la dirección y los detalles en el formato de la API', () => {
    expect(crearPedidoRequestDto({
      tipoEntrega: 'despacho',
      direccionEntrega: '  Calle 123  '
    }, [
      { id: '7', cantidad: '2' },
      { id: 'no-valido', cantidad: 1 },
      null
    ])).toEqual({
      direccionEntrega: 'Calle 123',
      detalles: [{ productoId: 7, cantidad: 2 }]
    });
  });

  it('agrega las observaciones al final de la dirección de despacho', () => {
    expect(crearPedidoRequestDto({
      direccionEntrega: 'Av. Central 123',
      observaciones: 'Entregar en portería',
      tipoEntrega: 'despacho'
    }, [{ id: 2, cantidad: 1 }]))
      .toEqual({
        direccionEntrega: 'Av. Central 123 - Obs: Entregar en portería',
        detalles: [{ productoId: 2, cantidad: 1 }]
      });
  });

  it('usa una dirección de retiro fija y válida', () => {
    expect(crearPedidoRequestDto({
      direccionEntrega: 'Casa',
      tipoEntrega: 'retiro'
    }, [{ id: 1, cantidad: 1 }]))
      .toEqual({
        direccionEntrega: 'Retiro en tienda Ferreteria Los Maestros',
        detalles: [{ productoId: 1, cantidad: 1 }]
      });
  });

  it('completa una dirección de despacho demasiado corta', () => {
    const pedido = crearPedidoRequestDto({
      direccionEntrega: 'Casa',
      tipoEntrega: 'despacho'
    }, [{ id: 1, cantidad: 1 }]);

    expect(pedido.direccionEntrega).toBe('Casa - Ferreteria Los Maestros');
  });

  it('limita la dirección a 200 caracteres', () => {
    const pedido = crearPedidoRequestDto({
      direccionEntrega: 'A'.repeat(300),
      tipoEntrega: 'despacho'
    }, [{ id: 1, cantidad: 1 }]);

    expect(pedido.direccionEntrega).toHaveLength(200);
  });
});
