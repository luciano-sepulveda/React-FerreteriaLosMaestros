export function crearPedidoRequestDto(datosFormulario = {}, itemsCarrito) {
  if (!Array.isArray(itemsCarrito)) {
    throw new Error('El carrito no contiene una lista de productos válida.');
  }

  const detalles = itemsCarrito
    .map((item) => ({
      productoId: Number(item?.id),
      cantidad: Number(item?.cantidad)
    }))
    .filter((item) =>
      Number.isSafeInteger(item.productoId) &&
      item.productoId > 0 &&
      Number.isFinite(item.cantidad) &&
      Number.isInteger(item.cantidad) &&
      item.cantidad > 0
    );

  if (detalles.length === 0) {
    throw new Error('El pedido debe incluir al menos un producto con identificador válido.');
  }

  const tipoEntrega = String(datosFormulario.tipoEntrega || 'RETIRO').toUpperCase();
  const esDespacho = tipoEntrega === 'DESPACHO';
  const latitud = Number(datosFormulario.latitud);
  const longitud = Number(datosFormulario.longitud);
  const coordenadasDespacho = esDespacho && Number.isFinite(latitud) && Number.isFinite(longitud)
    ? { latitud, longitud }
    : {};
  return {
    tipo: String(datosFormulario.tipo || 'PEDIDO').toUpperCase(),
    tipoEntrega,
    ...(esDespacho ? {
      direccionEntrega: String(datosFormulario.direccionEntrega || '').trim(),
      ...coordenadasDespacho
    } : {}),
    observaciones: String(datosFormulario.observaciones || '').trim(),
    pagoPendienteFinMes: Boolean(datosFormulario.pagoPendienteFinMes),
    detalles
  };
}
