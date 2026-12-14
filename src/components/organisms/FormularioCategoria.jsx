import { useState } from 'react';
import { Card, Form } from 'react-bootstrap';
import CampoFormulario from '../molecules/CampoFormulario';
import Boton from '../atoms/Boton';
import { validarRequerido } from '../../utils/validaciones';
import { crearCategoriaRequestDto } from '../../dto/categoria.dto';

function FormularioCategoria(props) {
  const categoria = typeof props.categoriaAEditar === 'object' ? props.categoriaAEditar : null;
  const [nombre, setNombre] = useState(categoria?.nombre || props.categoriaAEditar || '');
  const [descripcion, setDescripcion] = useState(categoria?.descripcion || '');
  const [padreId, setPadreId] = useState(categoria?.padreId ?? '');
  const [error, setError] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    const errorValidacion = validarRequerido(nombre, 'Nombre de categoría');
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    try {
      if (props.alGuardar) {
        props.alGuardar(crearCategoriaRequestDto({ nombre, descripcion, padreId }));
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Card className="border-0 shadow-sm rounded-4 mb-4">
      <Card.Header className="bg-dark text-white py-3">
        <h5 className="fw-bold mb-0 text-warning">
          {props.categoriaAEditar ? 'Editar Categoría' : 'Nueva Categoría'}
        </h5>
      </Card.Header>
      <Card.Body className="p-4">
        <Form onSubmit={manejarEnvio}>
          <CampoFormulario
            etiqueta="Nombre de la Categoría *"
            marcador="Ej: Aislación y Techos"
            valor={nombre}
            alCambiar={(e) => {
              setNombre(e.target.value);
              if (error) setError('');
            }}
            error={error}
          />

          <CampoFormulario
            etiqueta="Descripción"
            marcador="Describe la categoría"
            valor={descripcion}
            alCambiar={(e) => setDescripcion(e.target.value)}
          />
          <Form.Group className="mb-3">
            <Form.Label>Categoría padre</Form.Label>
            <Form.Select value={padreId} onChange={(e) => setPadreId(e.target.value)}>
              <option value="">Sin categoría padre</option>
              {(props.categorias || []).filter((item) =>
                typeof item !== 'object' || item.id !== categoria?.id
              ).map((item) => {
                const objeto = typeof item === 'object' ? item : { id: item, nombre: item };
                return <option key={objeto.id} value={objeto.id}>{objeto.nombre}</option>;
              })}
            </Form.Select>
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
              texto="Guardar Categoría"
            />
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default FormularioCategoria;
