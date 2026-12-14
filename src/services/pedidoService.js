import api from './api';

function extraerLista(datos) {
  if (Array.isArray(datos)) return datos;
  if (Array.isArray(datos?.content)) return datos.content;
  return [];
}

function normalizarPedido(pedido) {
  const fechaCreacion = new Date(pedido.fechaCreacion);
  const detalles = Array.isArray(pedido.detalles) ? pedido.detalles : [];

  return {
    ...pedido,
    folio: `PED-${pedido.id}`,
    fecha: Number.isNaN(fechaCreacion.getTime())
      ? ''
      : fechaCreacion.toLocaleDateString('es-CL'),
    nombreCompleto: pedido.usuarioNombre || `Usuario ${pedido.usuarioId}`,
    correo: pedido.usuarioCorreo || '',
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

export async function listarPedidos(filtros = {}) {
  const respuesta = await api.get('/pedidos', { params: filtros });
  const pedidos = extraerLista(respuesta.data).map((pedido) => normalizarPedido(pedido));
  if (Array.isArray(respuesta.data)) return pedidos;
  return { ...respuesta.data, content: pedidos };
}

export async function obtenerPedidoPorId(id) {
  const respuesta = await api.get(`/pedidos/${id}`);
  return normalizarPedido(respuesta.data);
}

export async function actualizarEstadoPedido(id, estado) {
  const respuesta = await api.patch(`/pedidos/${id}/estado`, { estado });
  return respuesta.data;
}

export async function confirmarCotizacion(id) {
  const respuesta = await api.post(`/pedidos/${id}/confirmar`);
  return respuesta.data;
}

export async function marcarPedidoPagado(id) {
  const respuesta = await api.patch(`/pedidos/${id}/pago`, { pagado: true });
  return respuesta.data;
}

export async function obtenerComprobante(id) {
  const respuesta = await api.get(`/pedidos/${id}/comprobante`);
  return respuesta.data;
}

export async function listarPedidosDeUsuario(usuarioId, tipo) {
  const respuesta = await api.get(`/usuarios/${usuarioId}/pedidos`, {
    params: tipo ? { tipo } : undefined
  });
  return extraerLista(respuesta.data).map(normalizarPedido);
}
