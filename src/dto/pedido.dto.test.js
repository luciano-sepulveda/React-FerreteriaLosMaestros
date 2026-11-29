import { describe, expect, it } from 'vitest';
import { crearPedidoRequestDto } from './pedido.dto';

describe('crearPedidoRequestDto', () => {
  it('convierte la dirección y los ítems en el formato de la API', () => {
    expect(crearPedidoRequestDto('  Calle 123  ', [
      { id: '7', cantidad: '2' }
    ])).toEqual({
      direccionEntrega: 'Calle 123',
      items: [{ productoId: 7, cantidad: 2 }]
    });
  });

  it('construye una dirección de respaldo con entrega, perfil y observaciones', () => {
    expect(crearPedidoRequestDto('', [], 'contratista', 'Entregar en portería', 'despacho'))
      .toEqual({
        direccionEntrega: 'Despacho - contratista - Entregar en portería',
        items: []
      });
  });

  it('completa una dirección existente menor a cinco caracteres', () => {
    expect(crearPedidoRequestDto('Casa', [], 'particular', '', 'retiro'))
      .toEqual({
        direccionEntrega: 'Casa Retiro - particular -',
        items: []
      });
  });
});
