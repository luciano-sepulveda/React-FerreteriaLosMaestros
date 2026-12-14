import { describe, expect, it } from 'vitest';
import { crearPedidoRequestDto } from './pedido.dto';

describe('crearPedidoRequestDto', () => {
  it('convierte el pedido despacho y los detalles al contrato', () => {
    expect(crearPedidoRequestDto({
      tipo: 'PEDIDO',
      tipoEntrega: 'DESPACHO',
      direccionEntrega: '  Calle 123  ',
      latitud: -29.9,
      longitud: -71.25,
      observaciones: 'Entregar en portería',
      pagoPendienteFinMes: true
    }, [
      { id: '7', cantidad: '2' },
      { id: 'no-valido', cantidad: 1 },
      null
    ])).toEqual({
      tipo: 'PEDIDO',
      tipoEntrega: 'DESPACHO',
      direccionEntrega: 'Calle 123',
      latitud: -29.9,
      longitud: -71.25,
      observaciones: 'Entregar en portería',
      pagoPendienteFinMes: true,
      detalles: [{ productoId: 7, cantidad: 2 }]
    });
  });

  it('mantiene observaciones separadas de la dirección', () => {
    expect(crearPedidoRequestDto({
      direccionEntrega: 'Av. Central 123',
      observaciones: 'Entregar en portería',
      tipoEntrega: 'despacho'
    }, [{ id: 2, cantidad: 1 }]))
      .toEqual({
        tipo: 'PEDIDO',
        tipoEntrega: 'DESPACHO',
        direccionEntrega: 'Av. Central 123',
        observaciones: 'Entregar en portería',
        pagoPendienteFinMes: false,
        detalles: [{ productoId: 2, cantidad: 1 }]
      });
  });

  it('usa una dirección de retiro fija y válida', () => {
    expect(crearPedidoRequestDto({
      direccionEntrega: 'Casa',
      tipo: 'COTIZACION',
      tipoEntrega: 'retiro'
    }, [{ id: 1, cantidad: 1 }]))
      .toEqual({
        tipo: 'COTIZACION',
        tipoEntrega: 'RETIRO',
        observaciones: '',
        pagoPendienteFinMes: false,
        detalles: [{ productoId: 1, cantidad: 1 }]
      });
  });

  it('envía coordenadas para despacho', () => {
    const pedido = crearPedidoRequestDto({
      direccionEntrega: 'Casa',
      tipoEntrega: 'despacho',
      latitud: -29.9,
      longitud: -71.25
    }, [{ id: 1, cantidad: 1 }]);

    expect(pedido.latitud).toBe(-29.9);
    expect(pedido.longitud).toBe(-71.25);
  });

  it('normaliza la dirección sin recortarla ni mezclar observaciones', () => {
    const pedido = crearPedidoRequestDto({
      direccionEntrega: 'A'.repeat(300),
      tipoEntrega: 'despacho'
    }, [{ id: 1, cantidad: 1 }]);

    expect(pedido.direccionEntrega).toHaveLength(300);
  });
});
