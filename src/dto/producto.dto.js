export function crearProductoRequestDto(formulario) {
  return {
    ...formulario,
    precio: Number(formulario.precio ?? formulario.precioVenta),
    precioCompra: Number(formulario.precioCompra),
    precioVenta: Number(formulario.precioVenta),
    stock: Number(formulario.stock),
    stockMinimo: Number(formulario.stockMinimo)
  };
}
