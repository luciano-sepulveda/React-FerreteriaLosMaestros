import api from './api';

export async function listarProductos() {
  const respuesta = await api.get('/productos');
  return respuesta.data;
}

export async function obtenerProductoPorId(id) {
  const respuesta = await api.get(`/productos/${id}`);
  return respuesta.data;
}

export async function guardarProducto(datos) {
  const respuesta = await api.post('/productos', datos);
  return respuesta.data;
}

export async function actualizarProducto(id, datos) {
  const respuesta = await api.put(`/productos/${id}`, datos);
  return respuesta.data;
}

export async function eliminarProducto(id) {
  const respuesta = await api.delete(`/productos/${id}`);
  return respuesta.data;
}
