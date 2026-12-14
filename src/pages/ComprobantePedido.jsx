import { useEffect, useState } from 'react';
import { Container, Spinner } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import ComprobanteCompra from '../components/organisms/ComprobanteCompra';
import { obtenerComprobante } from '../services/pedidoService';

const ComprobantePedido = () => {
  const { id } = useParams();
  const [comprobante, setComprobante] = useState(null);
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    obtenerComprobante(id).then(setComprobante).finally(() => setCargando(false));
  }, [id]);
  if (cargando) return <Container className="py-5 text-center"><Spinner animation="border" /></Container>;
  return <Container className="py-4"><ComprobanteCompra comprobante={comprobante} /></Container>;
};

export default ComprobantePedido;
