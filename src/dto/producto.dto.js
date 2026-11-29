export function crearProductoRequestDto(formulario) {
  return {
    nombre: formulario.nombre,
    descripcion: formulario.descripcion || '',
    categoria: formulario.categoria,
    precio: Number(formulario.precio ?? formulario.precioVenta),
    stock: Number(formulario.stock),
    imagenUrl: formulario.imagenUrl || '',
    codigo: formulario.codigo || '',
    stockMinimo: Number(formulario.stockMinimo ?? 5)
  };
}
