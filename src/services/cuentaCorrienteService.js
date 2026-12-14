import api from './api';

export async function obtenerMiCuentaCorriente() {
  const respuesta = await api.get('/cuenta-corriente');
  return respuesta.data;
}

export async function obtenerCuentaCorrienteUsuario(usuarioId) {
  const respuesta = await api.get(`/cuenta-corriente/${usuarioId}`);
  return respuesta.data;
}
