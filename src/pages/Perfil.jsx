import { useEffect, useState } from 'react';
import { Alert, Card, Container, Form, Spinner } from 'react-bootstrap';
import useSesion from '../hooks/useSesion';
import useTituloPagina from '../hooks/useTituloPagina';
import { actualizarPerfil } from '../services/autenticacionService';
import { obtenerMiCuentaCorriente } from '../services/cuentaCorrienteService';
import { obtenerMensajeError } from '../services/api';
import { validarRut } from '../utils/validaciones';

const Perfil = () => {
  useTituloPagina('Mi perfil');
  const { usuarioSesion, actualizarUsuarioSesion } = useSesion();
  const [datos, setDatos] = useState({
    nombre: usuarioSesion?.nombreCompleto || usuarioSesion?.nombre || '',
    telefono: usuarioSesion?.telefono || '',
    direccion: usuarioSesion?.direccion || '',
    rut: usuarioSesion?.rut || '',
    tipoCliente: usuarioSesion?.tipoCliente || 'PARTICULAR',
    claveActual: '',
    claveNueva: ''
  });
  const [cuenta, setCuenta] = useState(null);
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    obtenerMiCuentaCorriente().then(setCuenta).catch(() => setCuenta(null));
  }, []);

  const cambiar = (campo, valor) => setDatos((actual) => ({ ...actual, [campo]: valor }));
  const guardar = async (evento) => {
    evento.preventDefault();
    setError('');
    const errorRut = validarRut(datos.rut);
    if (errorRut) return setError(errorRut);
    try {
      setGuardando(true);
      const respuesta = await actualizarPerfil({
        nombre: datos.nombre,
        telefono: datos.telefono,
        direccion: datos.direccion,
        rut: datos.rut,
        tipoCliente: datos.tipoCliente,
        claveActual: datos.claveActual || undefined,
        claveNueva: datos.claveNueva || undefined
      });
      actualizarUsuarioSesion(respuesta.usuario || respuesta);
    } catch (errorRespuesta) {
      setError(obtenerMensajeError(errorRespuesta));
    } finally {
      setGuardando(false);
    }
  };

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Mi perfil</h1>
      {error && <Alert variant="danger" aria-live="polite">{error}</Alert>}
      {cuenta?.habilitada && (
        <Alert variant="info">
          Cuenta corriente: saldo pendiente ${cuenta.saldoPendiente}, límite ${cuenta.limiteCredito},
          disponible ${cuenta.disponible}
        </Alert>
      )}
      <Card className="p-4">
        <Form onSubmit={guardar}>
          <Form.Group className="mb-3">
            <Form.Label>Correo</Form.Label>
            <Form.Control value={usuarioSesion?.correo || ''} readOnly />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Rol</Form.Label>
            <Form.Control value={usuarioSesion?.rol || usuarioSesion?.rolNombre || ''} readOnly />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control value={datos.nombre} onChange={(e) => cambiar('nombre', e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Teléfono</Form.Label>
            <Form.Control value={datos.telefono} onChange={(e) => cambiar('telefono', e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Dirección</Form.Label>
            <Form.Control value={datos.direccion} onChange={(e) => cambiar('direccion', e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>RUT</Form.Label>
            <Form.Control value={datos.rut} onChange={(e) => cambiar('rut', e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Tipo de cliente</Form.Label>
            <Form.Select value={datos.tipoCliente} onChange={(e) => cambiar('tipoCliente', e.target.value)}>
              <option value="PARTICULAR">Particular</option>
              <option value="CONTRATISTA">Contratista</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Clave actual</Form.Label>
            <Form.Control type="password" value={datos.claveActual} onChange={(e) => cambiar('claveActual', e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Clave nueva</Form.Label>
            <Form.Control type="password" value={datos.claveNueva} onChange={(e) => cambiar('claveNueva', e.target.value)} />
          </Form.Group>
          <button className="btn btn-warning" disabled={guardando}>
            {guardando ? <Spinner size="sm" animation="border" /> : 'Guardar perfil'}
          </button>
        </Form>
      </Card>
    </Container>
  );
};

export default Perfil;
