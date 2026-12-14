import { useCallback, useEffect, useRef, useState } from 'react';

function igualdadEstructural(anterior, actual) {
  return JSON.stringify(anterior) === JSON.stringify(actual);
}

export default function useSondeo(cargar, opciones = {}) {
  const intervaloMs = opciones.intervaloMs ?? 10000;
  const activo = opciones.activo !== false;
  const cargaRef = useRef(cargar);
  const datosRef = useRef(undefined);
  const cargandoRef = useRef(false);
  const abortRef = useRef(null);
  const [datos, setDatos] = useState(undefined);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);
  const detenidoRef = useRef(false);

  useEffect(() => {
    cargaRef.current = cargar;
  }, [cargar]);

  const refrescar = useCallback(async () => {
    if (!activo || detenidoRef.current || cargandoRef.current) return datosRef.current;
    cargandoRef.current = true;
    abortRef.current?.abort();
    const controlador = new AbortController();
    abortRef.current = controlador;
    try {
      const resultado = await cargaRef.current(controlador.signal);
      if (controlador.signal.aborted) return datosRef.current;
      if (!igualdadEstructural(datosRef.current, resultado)) {
        datosRef.current = resultado;
        setDatos(resultado);
      }
      setError('');
      setUltimaActualizacion(new Date());
      setCargando(false);
      return resultado;
    } catch (errorCarga) {
      if (controlador.signal.aborted) return datosRef.current;
      setError(navigator.onLine === false
        ? 'Sin conexión, reintentando'
        : errorCarga?.message || 'No fue posible actualizar los datos');
      setCargando(datosRef.current === undefined);
      return datosRef.current;
    } finally {
      cargandoRef.current = false;
      if (abortRef.current === controlador) abortRef.current = null;
    }
  }, [activo]);

  useEffect(() => {
    if (!activo) return undefined;
    const manejarVisibility = () => {
      if (document.visibilityState === 'visible') refrescar();
    };
    const manejarOnline = () => refrescar();
    const manejarFocus = () => refrescar();
    const manejarSesionExpirada = () => {
      detenidoRef.current = true;
      abortRef.current?.abort();
    };
    document.addEventListener('visibilitychange', manejarVisibility);
    window.addEventListener('online', manejarOnline);
    window.addEventListener('focus', manejarFocus);
    window.addEventListener('sesion:expirada', manejarSesionExpirada);
    return () => {
      document.removeEventListener('visibilitychange', manejarVisibility);
      window.removeEventListener('online', manejarOnline);
      window.removeEventListener('focus', manejarFocus);
      window.removeEventListener('sesion:expirada', manejarSesionExpirada);
      abortRef.current?.abort();
    };
  }, [activo, refrescar]);

  useEffect(() => {
    if (!activo) return undefined;
    refrescar();
    if (intervaloMs > 0) {
      const temporizador = window.setInterval(() => {
        if (document.visibilityState === 'visible') refrescar();
      }, intervaloMs);
      return () => window.clearInterval(temporizador);
    }
    return undefined;
  }, [activo, intervaloMs, refrescar]);

  return { datos, cargando, error, ultimaActualizacion, refrescar };
}
