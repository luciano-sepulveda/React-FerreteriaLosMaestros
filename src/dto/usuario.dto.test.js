import { describe, expect, it } from 'vitest';
import { crearUsuarioRequestDto } from './usuario.dto';

describe('crearUsuarioRequestDto', () => {
  it('envía solo los campos admitidos por el backend', () => {
    expect(crearUsuarioRequestDto({
      nombreCompleto: 'Ana Pérez',
      correo: 'ana@example.cl',
      clave: 'ClaveSegura123',
      rolId: '2',
      activo: true,
      rut: '11.111.111-1',
      telefono: '+56912345678'
    })).toEqual({
      nombre: 'Ana Pérez',
      correo: 'ana@example.cl',
      clave: 'ClaveSegura123',
      rolId: 2,
      activo: true
    });
  });
});
