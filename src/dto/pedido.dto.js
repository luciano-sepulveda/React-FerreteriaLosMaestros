export function crearPedidoRequestDto(datosFormulario, itemsCarrito, tipoEntrega = 'retiro') {
  const datos = typeof datosFormulario === 'string'
    ? { direccionEntrega: datosFormulario }
    : datosFormulario || {};
  const perfilCliente = String(datos.perfilCliente || datos.tipoCliente || 'particular').trim();
  const observaciones = String(datos.observaciones || '').trim();
  const tipoEntregaNormalizado = datos.tipoEntrega || tipoEntrega;
  const direccionAlternativa = `${tipoEntregaNormalizado === 'despacho' ? 'Despacho' : 'Retiro'} - ${perfilCliente} - ${observaciones}`;
  const direccionIngresada = datos.direccion || datos.direccionEntrega || datos.indicaciones || datos.observaciones || '';
  let direccionEntrega = String(direccionIngresada || direccionAlternativa).trim();

  if (direccionEntrega.length < 5) {
    direccionEntrega = `${direccionEntrega} ${direccionAlternativa}`.trim();
  }
  direccionEntrega = direccionEntrega.slice(0, 250).trim();

  if (direccionEntrega.length < 5) {
    direccionEntrega = 'Retiro en tienda Ferreteria Los Maestros';
  }
  if (!Array.isArray(itemsCarrito)) {
    throw new Error('El carrito no contiene una lista de productos válida.');
  }

  const items = itemsCarrito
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

  if (items.length === 0) {
    throw new Error('El pedido debe incluir al menos un producto con identificador válido.');
  }

  return {
    direccionEntrega,
    items
  };
}
