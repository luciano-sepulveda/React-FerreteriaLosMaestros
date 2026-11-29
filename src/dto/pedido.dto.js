export function crearPedidoRequestDto(datosFormulario, itemsCarrito, tipoEntrega = 'retiro') {
  const datos = typeof datosFormulario === 'string'
    ? { direccionEntrega: datosFormulario }
    : datosFormulario || {};
  const observaciones = String(datos.observaciones || '').trim();
  const tipoEntregaNormalizado = datos.tipoEntrega || tipoEntrega;
  let direccionEntrega;

  if (tipoEntregaNormalizado === 'despacho') {
    direccionEntrega = String(datos.direccionEntrega || '').trim();
    if (direccionEntrega.length < 5) {
      direccionEntrega = `${direccionEntrega || 'Despacho'} - Ferreteria Los Maestros`;
    }
  } else {
    direccionEntrega = 'Retiro en tienda Ferreteria Los Maestros';
  }

  if (observaciones) {
    direccionEntrega = `${direccionEntrega} - Obs: ${observaciones}`;
  }
  direccionEntrega = direccionEntrega.slice(0, 200).trim();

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

  return {
    direccionEntrega,
    detalles
  };
}
