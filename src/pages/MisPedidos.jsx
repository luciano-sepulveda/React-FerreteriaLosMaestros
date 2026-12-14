import { useEffect, useState } from 'react';
import { Alert, Container, Form, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useSesion from '../hooks/useSesion';
import useSondeo from '../hooks/useSondeo';
import useTituloPagina from '../hooks/useTituloPagina';
import { intervaloPedidosMs } from '../utils/configuracionSondeo';
import { listarPedidosDeUsuario, confirmarCotizacion } from '../services/pedidoService';
import { obtenerMiCuentaCorriente } from '../services/cuentaCorrienteService';
import { obtenerMensajeError } from '../services/api';

const estados = ['PENDIENTE', 'CONFIRMADO', 'EN_PREPARACION', 'ENTREGADO', 'CANCELADO'];

const MisPedidos = () => {
  useTituloPagina('Mis pedidos');
  const { usuarioSesion } = useSesion();
  const [tipo, setTipo] = useState('');
  const [estado, setEstado] = useState('');
  const [cuenta, setCuenta] = useState(null);
  const [error, setError] = useState('');

  const pedidosSondeo = useSondeo(
    () => listarPedidosDeUsuario(usuarioSesion?.id, tipo),
    { intervaloMs: intervaloPedidosMs }
  );

  useEffect(() => {
    obtenerMiCuentaCorriente().then(setCuenta).catch(() => setCuenta(null));
  }, []);

  const confirmar = async (id) => {
    try {
      await confirmarCotizacion(id);
      await pedidosSondeo.refrescar();
    } catch (errorRespuesta) {
      setError(obtenerMensajeError(errorRespuesta));
    }
  };

  const pedidos = (pedidosSondeo.datos || []).filter((pedido) => !estado || pedido.estado === estado);

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold">Mis pedidos y cotizaciones</h1>
      {pedidosSondeo.error && <Alert variant="warning">Sin conexión, reintentando</Alert>}
      {error && <Alert variant="danger" aria-live="polite">{error}</Alert>}
      {cuenta?.habilitada && (
        <Alert variant="info">Saldo pendiente ${cuenta.saldoPendiente} · Disponible ${cuenta.disponible} · Límite ${cuenta.limiteCredito}</Alert>
      )}
      <div className="d-flex gap-3 mb-3">
        <Form.Select value={tipo} onChange={(e) => setTipo(e.target.value)} aria-label="Tipo">
          <option value="">Todos los tipos</option>
          <option value="PEDIDO">Pedidos</option>
          <option value="COTIZACION">Cotizaciones</option>
        </Form.Select>
        <Form.Select value={estado} onChange={(e) => setEstado(e.target.value)} aria-label="Estado">
          <option value="">Todos los estados</option>
          {estados.map((item) => <option key={item}>{item}</option>)}
        </Form.Select>
      </div>
      <Table responsive striped>
        <thead><tr><th>Folio</th><th>Fecha</th><th>Tipo</th><th>Estado</th><th>Total</th><th>Pago</th><th></th></tr></thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.folio}</td>
              <td>{pedido.fechaCreacion}</td>
              <td>{pedido.tipo}</td>
              <td>{pedido.estado}</td>
              <td>${pedido.total}</td>
              <td>{pedido.pagoPendienteFinMes ? 'Pago pendiente a fin de mes' : ''}</td>
              <td>
                <Link className="btn btn-sm btn-outline-dark me-2" to={`/pedido/${pedido.id}`}>Ver comprobante</Link>
                {pedido.tipo === 'COTIZACION' && <button className="btn btn-sm btn-warning" onClick={() => confirmar(pedido.id)}>Confirmar cotización</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex flex-wrap gap-2" aria-label="Seguimiento">
        {estados.map((item) => <span key={item} className="badge text-bg-secondary">{item}</span>)}
      </div>
    </Container>
  );
};

export default MisPedidos;
