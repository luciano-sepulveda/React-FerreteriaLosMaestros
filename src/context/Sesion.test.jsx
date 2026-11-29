import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SesionProvider } from './Sesion';
import useSesion from '../hooks/useSesion';
import { obtenerPerfilApi } from '../services/autenticacionService';

vi.mock('../services/autenticacionService', () => ({
  obtenerPerfilApi: vi.fn()
}));

function PruebaSesion() {
  const { iniciarSesion, tieneRol } = useSesion();

  return (
    <div>
      <button onClick={() => iniciarSesion('token', { rolNombre: 'ADMINISTRADOR' })}>
        Iniciar
      </button>
      <span>{tieneRol(['ADMINISTRADOR']) ? 'administrador' : 'sin rol'}</span>
    </div>
  );
}

describe('SesionProvider', () => {
  beforeEach(() => {
    sessionStorage.clear();
    obtenerPerfilApi.mockResolvedValue({ rolNombre: 'ADMINISTRADOR' });
  });

  it('reconoce rolNombre del perfil como un rol administrativo', async () => {
    render(
      <SesionProvider>
        <PruebaSesion />
      </SesionProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Iniciar' }));

    await waitFor(() => {
      expect(screen.getByText('administrador')).toBeTruthy();
    });
    expect(sessionStorage.getItem('usuarioSesion')).toContain('ADMINISTRADOR');
  });
});
