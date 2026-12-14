import { describe, expect, it } from 'vitest';
import { crearRegistroRequestDto } from './autenticacion.dto';

describe('crearRegistroRequestDto', () => {
  it('adapta los datos del formulario al contrato de registro', () => {
    expect(crearRegistroRequestDto({
      nombreCompleto: 'Ana Pérez',
      correo: 'ana@example.cl',
      clave: 'ClaveSegura123',
      rut: '11.111.111-1',
      telefono: '+56912345678'
    })).toEqual({
      nombre: 'Ana Pérez',
      correo: 'ana@example.cl',
      clave: 'ClaveSegura123',
      rut: '11.111.111-1',
      telefono: '+56912345678',
      tipoCliente: 'PARTICULAR'
    });
  });
});
