import { describe, expect, it } from 'vitest';
import { crearPedidoRequestDto } from './pedido.dto';

describe('crearPedidoRequestDto', () => {
  it('convierte la dirección y los ítems en el formato de la API', () => {
    expect(crearPedidoRequestDto('  Calle 123  ', [
      { id: '7', cantidad: '2' },
      { id: 'no-valido', cantidad: 1 },
      null
    ])).toEqual({
      direccionEntrega: 'Calle 123',
      items: [{ productoId: 7, cantidad: 2 }]
    });
  });

  it('usa las observaciones del formulario cuando no hay una dirección', () => {
    expect(crearPedidoRequestDto({
      tipoCliente: 'contratista',
      observaciones: 'Entregar en portería',
      tipoEntrega: 'despacho'
    }, [{ id: 2, cantidad: 1 }]))
      .toEqual({
        direccionEntrega: 'Entregar en portería',
        items: [{ productoId: 2, cantidad: 1 }]
      });
  });

  it('completa una dirección existente menor a cinco caracteres', () => {
    expect(crearPedidoRequestDto('Casa', [{ id: 1, cantidad: 1 }], 'particular', '', 'retiro'))
      .toEqual({
        direccionEntrega: 'Casa Retiro - particular -',
        items: [{ productoId: 1, cantidad: 1 }]
      });
  });

  it('limita la dirección a 250 caracteres', () => {
    const pedido = crearPedidoRequestDto('A'.repeat(300), [{ id: 1, cantidad: 1 }]);

    expect(pedido.direccionEntrega).toHaveLength(250);
  });
});
