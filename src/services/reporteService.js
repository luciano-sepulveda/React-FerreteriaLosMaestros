import api from './api';

async function obtener(ruta, parametros = {}) {
  const respuesta = await api.get(ruta, { params: parametros });
  return respuesta.data;
}

export function obtenerVentas(parametros = {}) {
  return obtener('/reportes/ventas', parametros);
}

export function obtenerPedidosPorEstado(parametros = {}) {
  return obtener('/reportes/pedidos-por-estado', parametros);
}

export function obtenerProductosMasVendidos(limite = 5, parametros = {}) {
  return obtener('/reportes/productos-mas-vendidos', { limite, ...parametros });
}

export function obtenerComprasPorCliente(parametros = {}) {
  return obtener('/reportes/compras-por-cliente', parametros);
}
