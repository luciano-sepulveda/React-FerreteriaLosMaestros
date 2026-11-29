import api from './api';

function normalizarProducto(producto) {
  const precio = Number(producto.precioVenta ?? producto.precio ?? producto.price);
  const id = Number(producto.id);
  const stock = Number(producto.stock);
  const stockMinimo = Number(producto.stockMinimo);

  return {
    ...producto,
    id: Number.isFinite(id) ? id : 0,
    nombre: producto.nombre ?? producto.name ?? producto.nombreProducto ?? '',
    categoria: producto.categoria ?? producto.category ?? '',
    precio: Number.isFinite(precio) ? precio : 0,
    precioVenta: Number.isFinite(precio) ? precio : 0,
    stock: Number.isFinite(stock) ? stock : 0,
    stockMinimo: Number.isFinite(stockMinimo) ? stockMinimo : 0,
    imagenUrl: producto.imagenUrl ?? producto.imageUrl ?? producto.imagen ?? ''
  };
}

function normalizarColeccionProductos(datos) {
  if (Array.isArray(datos)) return datos.map(normalizarProducto);
  if (Array.isArray(datos?.content)) {
    return { ...datos, content: datos.content.map(normalizarProducto) };
  }
  return datos;
}

export async function listarProductos() {
  const respuesta = await api.get('/productos');
  return normalizarColeccionProductos(respuesta.data);
}

export async function obtenerProductoPorId(id) {
  const respuesta = await api.get(`/productos/${id}`);
  return normalizarProducto(respuesta.data);
}

export async function guardarProducto(datos) {
  const respuesta = await api.post('/productos', datos);
  return normalizarProducto(respuesta.data);
}

export async function actualizarProducto(id, datos) {
  const respuesta = await api.put(`/productos/${id}`, datos);
  return normalizarProducto(respuesta.data);
}

export async function eliminarProducto(id) {
  const respuesta = await api.delete(`/productos/${id}`);
  return respuesta.data;
}
