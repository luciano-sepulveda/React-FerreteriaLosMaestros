import api from './api';

function normalizarUsuario(usuario) {
  return {
    ...usuario,
    nombreCompleto: usuario.nombre,
    rol: usuario.rolNombre,
    rolId: usuario.rolId
  };
}

function normalizarListaUsuarios(datos) {
  if (Array.isArray(datos)) return datos.map(normalizarUsuario);
  if (Array.isArray(datos?.content)) {
    return { ...datos, content: datos.content.map(normalizarUsuario) };
  }
  return datos;
}

export async function listarUsuarios() {
  const respuesta = await api.get('/usuarios');
  return normalizarListaUsuarios(respuesta.data);
}

export async function obtenerUsuarioPorId(id) {
  const respuesta = await api.get(`/usuarios/${id}`);
  return normalizarUsuario(respuesta.data);
}

export async function crearUsuario(datos) {
  const respuesta = await api.post('/usuarios', datos);
  return normalizarUsuario(respuesta.data);
}

export async function actualizarUsuario(id, datos) {
  const respuesta = await api.put(`/usuarios/${id}`, datos);
  return normalizarUsuario(respuesta.data);
}

export async function eliminarUsuario(id) {
  const respuesta = await api.delete(`/usuarios/${id}`);
  return respuesta.data;
}

export async function actualizarCuentaCorriente(id, datos) {
  const respuesta = await api.patch(`/usuarios/${id}/cuenta-corriente`, datos);
  return respuesta.data;
}
