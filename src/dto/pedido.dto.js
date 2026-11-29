export function crearPedidoRequestDto(direccionEntrega, itemsCarrito) {
  const direccionNormalizada = String(direccionEntrega || '').trim();
  if (direccionNormalizada.length < 5) {
    throw new Error('La dirección de entrega debe tener al menos 5 caracteres.');
  }

  return {
    direccionEntrega: direccionNormalizada,
    items: itemsCarrito.map((item) => ({
      productoId: Number(item.id),
      cantidad: Number(item.cantidad)
    }))
  };
}
