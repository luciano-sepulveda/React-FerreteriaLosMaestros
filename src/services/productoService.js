import api from './api';

function normalizarProducto(producto) {
  const precio = Number(producto.precio);
  const id = Number(producto.id);
  const stock = Number(producto.stock);
  const stockMinimo = Number(producto.stockMinimo);

  return {
    id: Number.isFinite(id) ? id : 0,
    nombre: producto.nombre ?? '',
    descripcion: producto.descripcion ?? '',
    categoria: producto.categoria ?? '',
    precio: Number.isFinite(precio) ? precio : 0,
    precioVenta: Number.isFinite(precio) ? precio : 0,
    stock: Number.isFinite(stock) ? stock : 0,
    stockMinimo: Number.isFinite(stockMinimo) ? stockMinimo : 0,
    imagenUrl: producto.imagenUrl ?? '',
    codigo: producto.codigo ?? '',
    activo: producto.activo ?? true,
    ...(producto.categoriaId != null ? { categoriaId: Number(producto.categoriaId) } : {}),
    ...(producto.categoriaPadre != null ? { categoriaPadre: producto.categoriaPadre } : {})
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

export async function listarProductosCriticos(signal) {
  const respuesta = await api.get('/productos/criticos', { signal });
  return Array.isArray(respuesta.data) ? respuesta.data.map(normalizarProducto) : [];
}

export async function reponerProducto(id, cantidad) {
  const respuesta = await api.patch(`/productos/${id}/reposicion`, { cantidad });
  return normalizarProducto(respuesta.data);
}
