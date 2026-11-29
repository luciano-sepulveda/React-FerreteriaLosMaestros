import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from './api';
import { listarRoles } from './rolService';

vi.mock('./api', () => ({
  default: {
    get: vi.fn()
  }
}));

describe('rolService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('obtiene los roles disponibles desde el backend', async () => {
    const roles = [
      { id: 1, nombre: 'ADMINISTRADOR' },
      { id: 2, nombre: 'VENDEDOR' },
      { id: 3, nombre: 'CLIENTE' }
    ];
    api.get.mockResolvedValue({ data: roles });

    await expect(listarRoles()).resolves.toEqual(roles);
    expect(api.get).toHaveBeenCalledWith('/roles');
  });
});
