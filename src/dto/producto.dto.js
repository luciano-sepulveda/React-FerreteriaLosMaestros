export function crearProductoRequestDto(formulario) {
  const categoriaId = Number(formulario.categoriaId ?? formulario.categoria);
  return {
    nombre: formulario.nombre,
    descripcion: formulario.descripcion || '',
    categoriaId: Number.isFinite(categoriaId) ? categoriaId : 0,
    precio: Number(formulario.precio ?? formulario.precioVenta),
    stock: Number(formulario.stock),
    imagenUrl: formulario.imagenUrl || '',
    codigo: formulario.codigo || '',
    stockMinimo: Number(formulario.stockMinimo ?? 5)
  };
}
