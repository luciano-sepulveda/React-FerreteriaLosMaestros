import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
  timeout: 10000
});

api.interceptors.request.use((configuracion) => {
  const token = sessionStorage.getItem('tokenAcceso');
  if (token) {
    configuracion.headers.Authorization = `Bearer ${token}`;
  }
  return configuracion;
});

api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('tokenAcceso');
      sessionStorage.removeItem('usuarioSesion');
      window.dispatchEvent(new Event('sesion:expirada'));
      const esPedido = /\/pedidos(?:\/|$)/.test(error.config?.url || '');
      if (!esPedido && window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  }
);

export function obtenerMensajeError(error) {
  if (error.response) {
    const datos = error.response.data;
    if (typeof datos === 'string' && datos.trim()) return datos;
    const mensajeBase = datos?.mensaje || datos?.message || datos?.error || datos?.detail;
    const detalles = Array.isArray(datos?.detalles)
      ? datos.detalles
          .map((detalle) => {
            if (typeof detalle === 'string') return detalle;
            if (!detalle || typeof detalle !== 'object') return '';
            const mensajeDetalle = detalle.mensaje || detalle.message || detalle.defaultMessage;
            return detalle.campo && mensajeDetalle
              ? `${detalle.campo}: ${mensajeDetalle}`
              : mensajeDetalle || '';
          })
          .filter(Boolean)
          .join(' ')
      : '';
    if (typeof mensajeBase === 'string' && mensajeBase.trim()) {
      return detalles ? `${mensajeBase}: detalles: ${detalles}` : mensajeBase;
    }
    if (detalles) return `Detalles: ${detalles}`;
    if (Array.isArray(datos?.errors) && datos.errors.length > 0) {
      return datos.errors
        .map((detalle) => typeof detalle === 'string' ? detalle : detalle.defaultMessage || detalle.message)
        .filter(Boolean)
        .join(' ');
    }
    return `Ocurrió un error al procesar la solicitud (${error.response.status}).`;
  }
  if (error.code === 'ECONNABORTED') {
    return 'La solicitud excedió el tiempo de espera. Inténtalo nuevamente.';
  }
  if (error.request || error.code === 'ERR_NETWORK') {
    return 'No se pudo conectar con el servidor. Verifica tu conexión y la configuración CORS.';
  }
  return error.message || 'Ocurrió un error inesperado.';
}

export default api;
