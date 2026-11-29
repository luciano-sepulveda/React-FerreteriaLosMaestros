import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import useSesion from '../hooks/useSesion';
import { iniciarSesionApi, registrarUsuario } from '../services/autenticacionService';
import { crearLoginRequestDto, crearRegistroRequestDto } from '../dto/autenticacion.dto';
import { obtenerMensajeError } from '../services/api';

const formularioInicial = {
  nombreCompleto: '',
  rut: '',
  correo: '',
  telefono: '',
  clave: '',
  confirmarClave: '',
  tipoCliente: 'particular',
  razonSocial: ''
};

const Registro = () => {
  useTituloPagina('Registro de Usuario - Ferretería Los Maestros');
  const navegar = useNavigate();
  const { iniciarSesion } = useSesion();
  const [formulario, setFormulario] = useState(formularioInicial);
  const [estaCargando, setEstaCargando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    if (formulario.clave !== formulario.confirmarClave) {
      setMensaje({ tipo: 'danger', texto: 'Las contraseñas no coinciden.' });
      return;
    }
    setEstaCargando(true);
    setMensaje({ tipo: '', texto: '' });
    try {
      const registro = await registrarUsuario(crearRegistroRequestDto(formulario));
      let respuesta = registro;
      let token = respuesta.tokenAcceso || respuesta.accessToken || respuesta.token || respuesta.jwt;
      if (!token) {
        respuesta = await iniciarSesionApi(crearLoginRequestDto(formulario));
        token = respuesta.tokenAcceso || respuesta.accessToken || respuesta.token || respuesta.jwt;
      }
      const usuario = respuesta.usuarioSesion || respuesta.usuario || respuesta.perfil || {
        nombreCompleto: formulario.nombreCompleto,
        correo: formulario.correo,
        tipoCliente: formulario.tipoCliente
      };
      iniciarSesion(token, usuario);
      navegar('/catalogo');
    } catch (error) {
      setMensaje({ tipo: 'danger', texto: obtenerMensajeError(error) });
    } finally {
      setEstaCargando(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} sm={10} md={8} lg={7}>
          <Card className="shadow-sm p-3 p-md-4 rounded-4 border-0 bg-white">
            <Card.Body>
              <div className="text-center mb-4">
                <h1 className="h3 fw-bold text-dark mb-1">Ferretería Los Maestros</h1>
                <p className="text-muted small">Crea tu cuenta particular o de contratista</p>
              </div>
              {mensaje.texto && <Alert variant={mensaje.tipo}>{mensaje.texto}</Alert>}
              <Form onSubmit={manejarEnvio}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre y Apellidos *</Form.Label>
                  <Form.Control name="nombreCompleto" value={formulario.nombreCompleto} onChange={manejarCambio} required />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>RUT *</Form.Label>
                      <Form.Control name="rut" value={formulario.rut} onChange={manejarCambio} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Teléfono *</Form.Label>
                      <Form.Control name="telefono" type="tel" value={formulario.telefono} onChange={manejarCambio} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Correo Electrónico *</Form.Label>
                  <Form.Control name="correo" type="email" autoComplete="email" value={formulario.correo} onChange={manejarCambio} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Tipo de Cuenta</Form.Label>
                  <Form.Select name="tipoCliente" value={formulario.tipoCliente} onChange={manejarCambio}>
                    <option value="particular">Particular</option>
                    <option value="contratista">Contratista</option>
                  </Form.Select>
                </Form.Group>
                {formulario.tipoCliente === 'contratista' && (
                  <Form.Group className="mb-3">
                    <Form.Label>Razón Social o Empresa *</Form.Label>
                    <Form.Control name="razonSocial" value={formulario.razonSocial} onChange={manejarCambio} required />
                  </Form.Group>
                )}
                <Form.Group className="mb-4">
                  <Form.Label>Contraseña *</Form.Label>
                  <Form.Control name="clave" type="password" autoComplete="new-password" minLength={8} maxLength={72} value={formulario.clave} onChange={manejarCambio} required />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Confirmar Contraseña *</Form.Label>
                  <Form.Control name="confirmarClave" type="password" autoComplete="new-password" minLength={8} maxLength={72} value={formulario.confirmarClave} onChange={manejarCambio} required />
                </Form.Group>
                <Button type="submit" variant="warning" className="w-100 fw-bold" disabled={estaCargando}>
                  {estaCargando ? <><Spinner size="sm" animation="border" className="me-2" />Creando cuenta...</> : 'Crear Cuenta'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
          <div className="text-center mt-3">
            <Link to="/login" className="text-dark fw-semibold text-decoration-none">¿Ya tienes cuenta? Inicia sesión</Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Registro;
