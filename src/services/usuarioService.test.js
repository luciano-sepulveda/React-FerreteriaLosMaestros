import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { listarUsuarios } from './usuarioService';

vi.mock('./api', () => ({
  default: {
    get: vi.fn()
  }
}));

describe('usuarioService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normaliza los nombres y roles recibidos del backend', async () => {
    api.get.mockResolvedValue({
      data: [{
        id: 1,
        nombre: 'Ana Pérez',
        nombreCompleto: 'Nombre alternativo',
        correo: 'ana@example.cl',
        rolId: 2,
        rolNombre: 'ADMINISTRADOR',
        rol: 'VENDEDOR'
      }]
    });

    await expect(listarUsuarios()).resolves.toEqual([{
      id: 1,
      nombre: 'Ana Pérez',
      nombreCompleto: 'Ana Pérez',
      correo: 'ana@example.cl',
      rolId: 2,
      rolNombre: 'ADMINISTRADOR',
      rol: 'ADMINISTRADOR'
    }]);
  });
});
