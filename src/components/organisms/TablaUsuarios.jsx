import { Table } from 'react-bootstrap';
import FilaUsuario from '../molecules/FilaUsuario';

function TablaUsuarios(props) {
  const usuarios = props.usuarios || [];

  return (
    <div className="table-responsive">
      <Table hover className="align-middle small">
        <thead className="table-light">
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usr) => (
            <FilaUsuario
              key={usr.id}
              usuario={usr}
              alEditar={props.alEditarUsuario}
              alVerHistorial={props.alVerHistorial}
              alEliminar={props.alEliminarUsuario}
            />
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default TablaUsuarios;
