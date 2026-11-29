import { describe, expect, it } from 'vitest';
import { obtenerMensajeError } from './api';

describe('obtenerMensajeError', () => {
  it('combina el mensaje principal con los detalles de validación', () => {
    expect(obtenerMensajeError({
      response: {
        status: 400,
        data: {
          mensaje: 'Los datos enviados no son válidos',
          detalles: ['El pedido debe incluir al menos un detalle']
        }
      }
    })).toBe('Los datos enviados no son válidos: detalles: El pedido debe incluir al menos un detalle');
  });
});
