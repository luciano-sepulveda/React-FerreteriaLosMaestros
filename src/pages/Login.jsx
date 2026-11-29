import { useState } from 'react';
import { Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import TarjetaLogin from '../components/organisms/TarjetaLogin';
import useTituloPagina from '../hooks/useTituloPagina';
import useSesion from '../hooks/useSesion';
import { iniciarSesionApi, registrarUsuario } from '../services/autenticacionService';
import { crearLoginRequestDto, crearRegistroRequestDto } from '../dto/autenticacion.dto';
import { obtenerMensajeError } from '../services/api';

const Login = () => {
  useTituloPagina('Iniciar Sesión');
  const navegar = useNavigate();
  const ubicacion = useLocation();
  const { iniciarSesion } = useSesion();
  const [estaCargando, setEstaCargando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const manejarLoginExitoso = async (formulario) => {
    setEstaCargando(true);
    setMensaje({ tipo: '', texto: '' });
    try {
      const respuesta = await iniciarSesionApi(crearLoginRequestDto(formulario));
      const token = respuesta.tokenAcceso || respuesta.accessToken || respuesta.token || respuesta.jwt;
      const usuario = respuesta.usuarioSesion || respuesta.usuario || respuesta.perfil;
      iniciarSesion(token, usuario || { correo: formulario.correo });
      setMensaje({ tipo: 'success', texto: 'Sesión iniciada correctamente.' });
      const rol = String(usuario?.rolNombre || usuario?.rol || usuario?.role || '')
        .toUpperCase()
        .replace(/^ROLE_/, '');
      navegar(rol === 'ADMINISTRADOR' || rol === 'VENDEDOR' ? '/admin' : '/catalogo');
    } catch (error) {
      setMensaje({ tipo: 'danger', texto: obtenerMensajeError(error) });
    } finally {
      setEstaCargando(false);
    }
  };

  const manejarRegistroExitoso = async (formulario) => {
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
      setMensaje({ tipo: 'success', texto: 'Cuenta creada correctamente.' });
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
        <Col xs={12} sm={10} md={8} lg={6} xl={5}>
          {ubicacion.state?.aviso && <Alert variant="warning">{ubicacion.state.aviso}</Alert>}
          {mensaje.texto && <Alert variant={mensaje.tipo}>{mensaje.texto}</Alert>}
          {estaCargando && (
            <div className="text-center mb-3" role="status">
              <Spinner size="sm" animation="border" className="me-2" />
              Iniciando sesión...
            </div>
          )}
          <TarjetaLogin alLoginExitoso={manejarLoginExitoso} alRegistrarExitoso={manejarRegistroExitoso} />

          <div className="text-center mt-3">
            <p className="text-muted small">
              ¿No tienes cuenta de contratista?{' '}
              <Link to="/catalogo" className="text-dark fw-semibold text-decoration-none">
                Continuar como visitante al Catálogo →
              </Link>
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
