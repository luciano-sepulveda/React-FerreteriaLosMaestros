import { Card, Table, Row, Col } from 'react-bootstrap';
import Boton from '../atoms/Boton';
import Etiqueta from '../atoms/Etiqueta';
import { FilaResumen } from '../molecules/ResumenTotal';
import { formatearPrecio } from '../../utils/formatearPrecio';

function ComprobanteCompra(props) {
  const comprobante = props.comprobante;
  if (comprobante) {
    const cliente = comprobante.cliente || {};
    const items = comprobante.items || [];
    return (
      <Card className="border-0 shadow-lg rounded-4 overflow-hidden my-3">
        <Card.Header className="bg-dark text-white p-4">
          <h4 className="text-warning mb-1">Ferretería Los Maestros</h4>
          <div>Folio: {comprobante.folio}</div>
        </Card.Header>
        <Card.Body className="p-4">
          <p><strong>Tipo:</strong> {comprobante.tipo} · <strong>Estado:</strong> {comprobante.estado}</p>
          <p><strong>Fecha:</strong> {comprobante.fechaCreacion}</p>
          {comprobante.validoHasta && <p><strong>Válido hasta:</strong> {comprobante.validoHasta}</p>}
          <p><strong>Cliente:</strong> {cliente.nombre} · {cliente.rut} · {cliente.correo} · {cliente.telefono}</p>
          <p><strong>Entrega:</strong> {comprobante.tipoEntrega} {comprobante.direccionEntrega || ''}</p>
          <Table bordered responsive>
            <thead><tr><th>Código</th><th>Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th></tr></thead>
            <tbody>{items.map((item, indice) => <tr key={`${item.codigo}-${indice}`}><td>{item.codigo}</td><td>{item.nombre}</td><td>{item.cantidad}</td><td>{formatearPrecio(item.precioUnitario)}</td><td>{formatearPrecio(item.subtotal)}</td></tr>)}</tbody>
          </Table>
          <FilaResumen etiqueta="Subtotal Neto" valor={comprobante.subtotalNeto || 0} />
          <FilaResumen etiqueta="IVA" valor={comprobante.montoIva || 0} />
          <FilaResumen etiqueta="Despacho" valor={comprobante.costoDespacho || 0} />
          <FilaResumen etiqueta="Total" valor={comprobante.total || 0} esTotal />
          {comprobante.pagoPendienteFinMes && <p className="text-warning fw-bold">Pago pendiente a fin de mes</p>}
          <Boton texto="Imprimir" variante="outline-dark" alHacerClic={() => window.print()} claseAdicional="px-3" />
        </Card.Body>
      </Card>
    );
  }
  if (!props.orden) return null;

  const esCotizacion = Boolean(props.orden.esCotizacion);
  const folio = props.orden.folio || (esCotizacion ? 'COT-000001' : 'ORD-000001');
  const textoVolver = props.textoVolver || '← Volver al Catálogo';

  const manejarImprimir = () => {
    window.print();
  };

  return (
    <Card className="border-0 shadow-lg rounded-4 overflow-hidden my-3">
      <Card.Header className="bg-dark text-white p-4 border-bottom border-warning border-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="fs-4">🔨</span>
              <h4 className="fw-bold text-warning mb-0">Ferretería Los Maestros</h4>
            </div>
            <small className="text-light opacity-75">
              RUT: 76.543.210-K · Casa Matriz: Balmaceda 1420, La Serena · Fono: +56 51 222 3344
            </small>
          </div>

          <div className="text-end">
            <Etiqueta variante={esCotizacion ? 'info' : 'success'} esPildora={true} claseAdicional="fs-6 px-3 py-2">
              {esCotizacion ? 'Documento de Cotización' : '✓ Compra Aprobada'}
            </Etiqueta>
            <div className="fw-bold text-white mt-1">Folio: #{folio}</div>
            <small className="text-light opacity-75 d-block">{props.orden.fecha}</small>
          </div>
        </div>
      </Card.Header>

      <Card.Body className="p-4">
        <div className={`p-3 rounded-3 mb-4 text-center ${esCotizacion ? 'bg-light text-dark border' : 'bg-success bg-opacity-10 text-success border border-success'}`}>
          <h5 className="fw-bold mb-1">
            {esCotizacion ? '📄 Cotización Generada con Éxito' : '🎉 ¡Gracias por tu compra! Tu pedido ha sido registrado'}
          </h5>
          <p className="mb-0 small">
            {esCotizacion
              ? 'Esta cotización tiene una validez de 15 días corridos y reserva de stock sujeta a confirmación.'
              : `Hemos enviado el detalle y boleta electrónica a ${props.orden.correo || 'tu correo registrado'}.`}
          </p>
        </div>

        <Row className="mb-4 g-3">
          <Col md={6}>
            <div className="p-3 bg-light rounded-3 h-100 border">
              <h6 className="fw-bold text-dark border-bottom pb-2 mb-2">Datos del Cliente</h6>
              <p className="small mb-1"><strong>Nombre:</strong> {props.orden.nombreCompleto || 'Cliente Particular'}</p>
              <p className="small mb-1"><strong>RUT:</strong> {props.orden.rut || 'No especificado'}</p>
              <p className="small mb-1"><strong>Correo:</strong> {props.orden.correo || 'No especificado'}</p>
              <p className="small mb-0"><strong>Teléfono:</strong> {props.orden.telefono || 'No especificado'}</p>
            </div>
          </Col>

          <Col md={6}>
            <div className="p-3 bg-light rounded-3 h-100 border">
              <h6 className="fw-bold text-dark border-bottom pb-2 mb-2">Modalidad de Entrega y Pago</h6>
              <p className="small mb-1">
                <strong>Entrega:</strong>{' '}
                {props.orden.tipoEntrega === 'despacho'
                  ? `🚚 Despacho a obra: ${props.orden.direccionEntrega || ''}, ${props.orden.comuna || 'La Serena'}`
                  : '🏪 Retiro en sucursal La Serena (Balmaceda 1420)'}
              </p>
              <p className="small mb-1">
                <strong>Medio de pago:</strong>{' '}
                {props.orden.medioPago === 'webpay'
                  ? 'Webpay / Débito y Crédito'
                  : props.orden.medioPago === 'cuentacorriente'
                  ? 'Cuenta Corriente Contratista (30 días)'
                  : 'Transferencia Bancaria Electrónica'}
              </p>
              <p className="small mb-0">
                <strong>Tipo Documento:</strong> {props.orden.tipoCliente === 'contratista' ? 'Factura Electrónica' : 'Boleta Electrónica'}
              </p>
            </div>
          </Col>
        </Row>

        <h6 className="fw-bold text-dark mb-2">Detalle de Productos</h6>
        <div className="table-responsive mb-3">
          <Table bordered hover className="align-middle small">
            <thead className="table-dark">
              <tr>
                <th>Código</th>
                <th>Producto</th>
                <th className="text-center">Cant.</th>
                <th className="text-end">Precio Unit. (IVA inc.)</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {props.orden.items && props.orden.items.map((item) => (
                <tr key={item.producto?.id || item.id || item.codigo}>
                  <td>
                    <Etiqueta variante="light" claseAdicional="border">
                      {item.producto?.codigo || item.codigo || item.id}
                    </Etiqueta>
                  </td>
                  <td>
                    <strong>{item.producto?.nombre || item.nombre}</strong>
                    <span className="d-block text-muted">
                      {item.producto?.marca || ''} · {item.producto?.categoria || ''}
                    </span>
                  </td>
                  <td className="text-center fw-bold">{item.cantidad}</td>
                  <td className="text-end">{formatearPrecio(item.producto?.precioVenta || item.precioVenta || item.precio || 0)}</td>
                  <td className="text-end fw-bold text-dark">{formatearPrecio(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

        <div className="row justify-content-end mb-4">
          <div className="col-md-6 col-lg-5">
            <div className="p-3 bg-light rounded-3 border">
              <FilaResumen etiqueta="Subtotal Neto" valor={props.orden.subtotalNeto || 0} />
              <FilaResumen etiqueta="IVA (19%)" valor={props.orden.montoIva || 0} />
              {props.orden.costoDespacho > 0 && (
                <FilaResumen etiqueta="Despacho a faena" valor={props.orden.costoDespacho} />
              )}
              <FilaResumen etiqueta="Valor Total a Pagar" valor={props.orden.totalPagar || 0} esTotal={true} />
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 justify-content-between pt-3 border-top">
          <div className="ancho-minimo-180">
            <Boton
              texto="🖨️ Imprimir / Guardar PDF"
              variante="outline-dark"
              alHacerClic={manejarImprimir}
              claseAdicional="px-3"
            />
          </div>

          <div className="ancho-minimo-220">
            <Boton
              texto={textoVolver}
              variante="warning"
              alHacerClic={props.alVolverAlCatalogo}
              claseAdicional="px-4"
            />
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ComprobanteCompra;
