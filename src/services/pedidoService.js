import api from './api';

export async function crearPedido(datos) {
  const respuesta = await api.post('/pedidos', datos);
  return respuesta.data;
}

export async function listarPedidos() {
  const respuesta = await api.get('/pedidos');
  return respuesta.data;
}

export async function obtenerPedidoPorId(id) {
  const respuesta = await api.get(`/pedidos/${id}`);
  return respuesta.data;
}

export async function actualizarEstadoPedido(id, estado) {
  const respuesta = await api.patch(`/pedidos/${id}/estado`, { estado });
  return respuesta.data;
}
