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

  it('rechaza direcciones menores a cinco caracteres', () => {
    expect(() => crearPedidoRequestDto('Casa', [])).toThrow(
      'La dirección de entrega debe tener al menos 5 caracteres.'
    );
  });
});
