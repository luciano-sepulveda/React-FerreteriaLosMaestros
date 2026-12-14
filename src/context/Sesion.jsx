import { useCallback, useEffect, useState } from 'react';
import { SesionContext } from './SesionContexto';
import { obtenerPerfilApi } from '../services/autenticacionService';

function leerUsuarioSesion() {
  const guardado = sessionStorage.getItem('usuarioSesion');
  if (!guardado) return null;
  try {
    return JSON.parse(guardado);
  } catch {
    sessionStorage.removeItem('usuarioSesion');
    return null;
  }
}

export function SesionProvider(props) {
  const [tokenAcceso, setTokenAcceso] = useState(() => sessionStorage.getItem('tokenAcceso'));
  const [usuarioSesion, setUsuarioSesion] = useState(leerUsuarioSesion);
  const [estaValidandoSesion, setEstaValidandoSesion] = useState(Boolean(tokenAcceso));
  const [errorSesion, setErrorSesion] = useState('');

  const cerrarSesion = useCallback(() => {
    sessionStorage.removeItem('tokenAcceso');
    sessionStorage.removeItem('usuarioSesion');
    setTokenAcceso(null);
    setUsuarioSesion(null);
    setEstaValidandoSesion(false);
    setErrorSesion('');
  }, []);

  useEffect(() => {
    const manejarSesionExpirada = () => cerrarSesion();
    window.addEventListener('sesion:expirada', manejarSesionExpirada);
    return () => {
      window.removeEventListener('sesion:expirada', manejarSesionExpirada);
    };
  }, [cerrarSesion]);

  useEffect(() => {
    if (!tokenAcceso) return undefined;

    let vigente = true;
    obtenerPerfilApi()
      .then((perfil) => {
        if (!vigente) return;
        const usuario = perfil.usuarioSesion || perfil.usuario || perfil;
        setUsuarioSesion(usuario);
        sessionStorage.setItem('usuarioSesion', JSON.stringify(usuario));
      })
      .catch(() => {
        if (!vigente) return;
        cerrarSesion();
        setErrorSesion('No fue posible validar tu sesión. Inicia sesión nuevamente.');
      })
      .finally(() => {
        if (vigente) setEstaValidandoSesion(false);
      });

    return () => {
      vigente = false;
    };
  }, [tokenAcceso, cerrarSesion]);

  const iniciarSesion = useCallback((token, usuario) => {
    if (!token) {
      throw new Error('La respuesta de autenticación no contiene un token de acceso.');
    }
    sessionStorage.setItem('tokenAcceso', token);
    sessionStorage.setItem('usuarioSesion', JSON.stringify(usuario));
    setTokenAcceso(token);
    setUsuarioSesion(usuario);
    setEstaValidandoSesion(true);
    setErrorSesion('');
  }, []);

  const actualizarUsuarioSesion = useCallback((usuario) => {
    sessionStorage.setItem('usuarioSesion', JSON.stringify(usuario));
    setUsuarioSesion(usuario);
  }, []);

  const tieneRol = useCallback((rolesPermitidos) => {
    if (!usuarioSesion) return false;
    const rolesUsuario = [
      ...(Array.isArray(usuarioSesion.roles)
        ? usuarioSesion.roles.map((rol) =>
          typeof rol === 'string' ? rol : rol?.authority || rol?.nombre
        )
        : []),
      usuarioSesion.rol,
      usuarioSesion.role,
      usuarioSesion.rolNombre
    ];
    const normalizarRol = (rol) => String(rol).toUpperCase().replace(/^ROLE_/, '');
    const rolesNormalizados = rolesUsuario
      .filter(Boolean)
      .map(normalizarRol);
    return rolesPermitidos.some((rol) => rolesNormalizados.includes(normalizarRol(rol)));
  }, [usuarioSesion]);

  return (
    <SesionContext.Provider
      value={{
        tokenAcceso,
        usuarioSesion,
        usuarioActivo: usuarioSesion,
        estaValidandoSesion,
        errorSesion,
        iniciarSesion,
        cerrarSesion,
        actualizarUsuarioSesion,
        tieneRol
      }}
    >
      {props.children}
    </SesionContext.Provider>
  );
}
