import api from './api';

export async function listarRoles() {
  const respuesta = await api.get('/roles');
  return Array.isArray(respuesta.data) ? respuesta.data : [];
}
