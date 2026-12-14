import { Table } from 'react-bootstrap';
import FilaCategoria from '../molecules/FilaCategoria';

function TablaCategorias(props) {
  const categorias = props.categorias || [];

  return (
    <div className="table-responsive">
      <Table hover className="align-middle small">
        <thead className="table-light">
          <tr>
            <th>Nombre de Categoría</th>
            <th>Descripción</th>
            <th>Categoría padre</th>
            <th>Productos / Subcategorías</th>
            <th className="text-end">Acción</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((cat) => (
            <FilaCategoria
              key={typeof cat === 'object' ? cat.id : cat}
              categoria={cat}
              alEditar={props.alEditarCategoria}
              alEliminar={props.alEliminarCategoria}
            />
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default TablaCategorias;
