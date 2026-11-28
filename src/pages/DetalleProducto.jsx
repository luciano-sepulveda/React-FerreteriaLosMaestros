import { useEffect, useState } from 'react';
import { Alert, Container, Breadcrumb, Spinner } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import DetalleProducto from '../components/organisms/DetalleProducto';
import { obtenerProductoPorId } from '../services/productoService';
import useCarrito from '../hooks/useCarrito';
import useTituloPagina from '../hooks/useTituloPagina';
import { obtenerMensajeError } from '../services/api';

const PaginaDetalleProducto = () => {
  const { id } = useParams();
  const navegar = useNavigate();
  const { agregarAlCarrito } = useCarrito();
  const [resultado, setResultado] = useState({ id, producto: null, error: '' });
  const producto = resultado.id === id ? resultado.producto : null;
  const estaCargando = Boolean(id) && (resultado.id !== id || resultado.cargando !== false);
  const errorCarga = resultado.id === id ? resultado.error : '';

  useEffect(() => {
    if (!id) return undefined;

    let vigente = true;
    obtenerProductoPorId(id)
      .then((respuesta) => {
        if (vigente) setResultado({ id, producto: respuesta, error: '', cargando: false });
      })
      .catch((error) => {
        if (vigente) {
          setResultado({ id, producto: null, error: obtenerMensajeError(error), cargando: false });
        }
      })
    return () => {
      vigente = false;
    };
  }, [id]);

  useTituloPagina(producto ? `${producto.nombre} - Ferretería Los Maestros` : 'Detalle de Producto');

  const manejarAgregarAlCarrito = (prod, cantidad) => {
    agregarAlCarrito(prod, cantidad);
  };

  const manejarCotizar = (prod, cantidad) => {
    agregarAlCarrito(prod, cantidad);
    navegar('/carrito');
  };

  const manejarVolver = () => {
    navegar('/catalogo');
  };

  return (
    <Container className="py-4">
      <Breadcrumb className="small mb-3">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
          Inicio
        </Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/catalogo' }}>
          Catálogo
        </Breadcrumb.Item>
        {producto && (
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: `/categoria/${encodeURIComponent(producto.categoria)}` }}>
            {producto.categoria}
          </Breadcrumb.Item>
        )}
        <Breadcrumb.Item active>
          {producto ? producto.nombre : 'Detalle'}
        </Breadcrumb.Item>
      </Breadcrumb>

      {estaCargando && (
        <Alert variant="info" role="status">
          <Spinner size="sm" animation="border" className="me-2" />
          Cargando producto...
        </Alert>
      )}
      {errorCarga && <Alert variant="danger">{errorCarga}</Alert>}

      {!estaCargando && (
        <DetalleProducto
          producto={producto}
          alAgregarAlCarrito={manejarAgregarAlCarrito}
          alCotizar={manejarCotizar}
          alVolver={manejarVolver}
        />
      )}
    </Container>
  );
};

export default PaginaDetalleProducto;
