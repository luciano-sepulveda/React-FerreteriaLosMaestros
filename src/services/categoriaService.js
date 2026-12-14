import api from './api';

export async function listarCategorias(signal) {
  const respuesta = await api.get('/categorias', { signal });
  return Array.isArray(respuesta.data) ? respuesta.data : respuesta.data?.content || [];
}

export async function obtenerCategoriaPorId(id) {
  const respuesta = await api.get(`/categorias/${id}`);
  return respuesta.data;
}

export async function crearCategoria(datos) {
  const respuesta = await api.post('/categorias', datos);
  return respuesta.data;
}

export async function actualizarCategoria(id, datos) {
  const respuesta = await api.put(`/categorias/${id}`, datos);
  return respuesta.data;
}

export async function eliminarCategoria(id) {
  await api.delete(`/categorias/${id}`);
}
