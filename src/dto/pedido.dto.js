export function crearPedidoRequestDto(
  direccionEntrega,
  itemsCarrito,
  perfilCliente = 'particular',
  observaciones = '',
  tipoEntrega = 'retiro'
) {
  const direccionFormulario = String(direccionEntrega ?? '').trim();
  const perfilNormalizado = String(perfilCliente || 'particular').trim();
  const observacionesNormalizadas = String(observaciones || '').trim();
  const detalleEntrega = `${tipoEntrega === 'despacho' ? 'Despacho' : 'Retiro'} - ${perfilNormalizado} - ${observacionesNormalizadas}`.trim();
  const direccionNormalizada = direccionFormulario.length >= 5
    ? direccionFormulario
    : `${direccionFormulario} ${detalleEntrega}`.trim();

  return {
    direccionEntrega: direccionNormalizada,
    items: itemsCarrito.map((item) => ({
      productoId: Number(item.id),
      cantidad: Number(item.cantidad)
    }))
  };
}
