import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import useSesion from '../../hooks/useSesion';

vi.mock('../../hooks/useSesion', () => ({
  default: vi.fn()
}));

vi.mock('../../hooks/useCarrito', () => ({
  default: () => ({ cantidadTotalArticulos: 0 })
}));

describe('Navbar por rol', () => {
  beforeEach(() => {
    sessionStorage.clear();
    sessionStorage.setItem('tokenAcceso', 'token');
  });

  it.each(['ADMINISTRADOR', 'VENDEDOR'])('muestra Administración para %s', (rol) => {
    useSesion.mockReturnValue({
      tokenAcceso: 'token',
      usuarioSesion: { nombre: 'Usuario', rolNombre: rol },
      cerrarSesion: vi.fn(),
      tieneRol: (roles) => roles.includes(rol)
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.getByRole('button', { name: 'Administrador' })).toBeTruthy();
    expect(screen.queryByText('Iniciar Sesión')).toBeNull();
  });

  it('no muestra Administración para CLIENTE', () => {
    useSesion.mockReturnValue({
      tokenAcceso: 'token',
      usuarioSesion: { nombre: 'Cliente', rolNombre: 'CLIENTE' },
      cerrarSesion: vi.fn(),
      tieneRol: (roles) => roles.includes('CLIENTE')
    });

    render(<MemoryRouter><Navbar /></MemoryRouter>);

    expect(screen.queryByRole('button', { name: 'Administrador' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeTruthy();
  });
});
