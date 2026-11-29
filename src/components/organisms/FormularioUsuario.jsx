import { useState } from 'react';
import { Alert, Card, Form, Row, Col } from 'react-bootstrap';
import CampoFormulario from '../molecules/CampoFormulario';
import Boton from '../atoms/Boton';
import { validarRequerido, validarCorreo } from '../../utils/validaciones';

function FormularioUsuario(props) {
  const [datos, setDatos] = useState({
    nombreCompleto: props.usuarioAEditar?.nombreCompleto || '',
    correo: props.usuarioAEditar?.correo || '',
    clave: '',
    rolId: props.usuarioAEditar?.rolId ? String(props.usuarioAEditar.rolId) : '',
    activo: props.usuarioAEditar?.activo !== false
  });
  const [errores, setErrores] = useState({});
  const [rolSeleccionadoManualmente, setRolSeleccionadoManualmente] = useState(false);
  const rolCliente = (props.roles || []).find((rol) => rol.nombre === 'CLIENTE');
  const rolId = datos.rolId || (
    !rolSeleccionadoManualmente && !props.usuarioAEditar?.rolId
      ? String(rolCliente?.id || '')
      : ''
  );

  const manejarCambio = (campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    if (errores[campo]) {
      setErrores((prev) => ({ ...prev, [campo]: '' }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};
    const errorNombre = validarRequerido(datos.nombreCompleto, 'Nombre');
    const errorCorreo = validarCorreo(datos.correo);

    if (errorNombre) nuevosErrores.nombreCompleto = errorNombre;
    if (errorCorreo) nuevosErrores.correo = errorCorreo;
    if (!props.usuarioAEditar && !datos.clave) {
      nuevosErrores.clave = 'La contraseña es obligatoria.';
    } else if (datos.clave && datos.clave.length < 8) {
      nuevosErrores.clave = 'La contraseña debe tener al menos 8 caracteres.';
    }
    if (!rolId) nuevosErrores.rolId = 'Selecciona un rol.';

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    if (validar() && props.alGuardar) {
      props.alGuardar({ ...datos, rolId: Number(rolId) });
    }
  };

  return (
    <Card className="border-0 shadow-sm rounded-4 mb-4">
      <Card.Header className="bg-dark text-white py-3">
        <h5 className="fw-bold mb-0 text-warning">
          {props.usuarioAEditar ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h5>
      </Card.Header>
      <Card.Body className="p-4">
        {props.errorRoles && <Alert variant="danger">{props.errorRoles}</Alert>}
        <Form onSubmit={manejarEnvio}>
          <Row>
            <Col md={6}>
              <CampoFormulario
                etiqueta="Nombre Completo *"
                marcador="Ej: Juan Pérez Morales"
                valor={datos.nombreCompleto}
                alCambiar={(evento) => manejarCambio('nombreCompleto', evento.target.value)}
                error={errores.nombreCompleto}
              />
            </Col>
            <Col md={6}>
              <CampoFormulario
                tipo="email"
                etiqueta="Correo Electrónico *"
                marcador="Ej: contacto@empresa.cl"
                valor={datos.correo}
                alCambiar={(evento) => manejarCambio('correo', evento.target.value)}
                error={errores.correo}
              />
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small">
                  Contraseña {props.usuarioAEditar ? '(opcional al editar)' : '*'}
                </Form.Label>
                <Form.Control
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={72}
                  required={!props.usuarioAEditar}
                  value={datos.clave}
                  onChange={(evento) => manejarCambio('clave', evento.target.value)}
                  isInvalid={Boolean(errores.clave)}
                />
                <Form.Control.Feedback type="invalid">{errores.clave}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold small">Rol en el Sistema *</Form.Label>
                <Form.Select
                  value={rolId}
                  onChange={(evento) => {
                    setRolSeleccionadoManualmente(true);
                    manejarCambio('rolId', evento.target.value);
                  }}
                  className="py-2"
                  isInvalid={Boolean(errores.rolId)}
                  disabled={(props.roles || []).length === 0}
                >
                  <option value="">Seleccionar rol</option>
                  {(props.roles || []).map((rol) => (
                    <option key={rol.id} value={rol.id}>{rol.nombre}</option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errores.rolId}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Usuario activo"
              checked={datos.activo}
              onChange={(evento) => manejarCambio('activo', evento.target.checked)}
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <Boton
              variante="outline-secondary"
              tamano="sm"
              claseAdicional="w-auto px-4"
              alHacerClic={props.alCancelar}
              texto="Cancelar"
            />
            <Boton
              tipo="submit"
              variante="warning"
              tamano="sm"
              claseAdicional="w-auto px-4 fw-bold"
              texto="Guardar Usuario"
            />
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default FormularioUsuario;
