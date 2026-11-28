export function crearPedidoRequestDto(direccionEntrega, itemsCarrito) {
  return {
    direccionEntrega,
    items: itemsCarrito.map((item) => ({
      productoId: Number(item.producto?.id ?? item.productoId),
      cantidad: Number(item.cantidad)
    }))
  };
}
