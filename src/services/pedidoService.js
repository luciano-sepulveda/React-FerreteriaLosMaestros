import api from './api';

function extraerLista(datos) {
  if (Array.isArray(datos)) return datos;
  if (Array.isArray(datos?.content)) return datos.content;
  return [];
}

function normalizarPedido(pedido, usuarios) {
  const usuarioId = Number(pedido.usuarioId);
  const usuario = usuarios.find((item) => Number(item.id) === usuarioId);
  const fechaCreacion = new Date(pedido.fechaCreacion);
  const detalles = Array.isArray(pedido.detalles) ? pedido.detalles : [];

  return {
    ...pedido,
    folio: `PED-${pedido.id}`,
    fecha: Number.isNaN(fechaCreacion.getTime())
      ? ''
      : fechaCreacion.toLocaleDateString('es-CL'),
    nombreCompleto: usuario?.nombreCompleto || usuario?.nombre || `Usuario ${pedido.usuarioId}`,
    correo: usuario?.correo || '',
    totalPagar: Number(pedido.total) || 0,
    tipoEntrega: String(pedido.direccionEntrega || '').startsWith('Retiro') ? 'retiro' : 'despacho',
    esCotizacion: false,
    items: detalles.map((detalle) => ({
      id: detalle.productoId,
      nombre: detalle.productoNombre,
      cantidad: Number(detalle.cantidad),
      precio: Number(detalle.precioUnitario),
      subtotal: Number(detalle.subtotal)
    }))
  };
}

export async function crearPedido(datos) {
  const respuesta = await api.post('/pedidos', datos);
  return respuesta.data;
}

export async function listarPedidos(usuarios = []) {
  const respuesta = await api.get('/pedidos');
  const pedidos = extraerLista(respuesta.data).map((pedido) => normalizarPedido(pedido, usuarios));
  if (Array.isArray(respuesta.data)) return pedidos;
  return { ...respuesta.data, content: pedidos };
}

export async function obtenerPedidoPorId(id) {
  const respuesta = await api.get(`/pedidos/${id}`);
  return normalizarPedido(respuesta.data, []);
}

export async function actualizarEstadoPedido(id, estado) {
  const respuesta = await api.patch(`/pedidos/${id}/estado`, { estado });
  return respuesta.data;
}
