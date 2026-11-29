import Boton from '../atoms/Boton';
import Etiqueta from '../atoms/Etiqueta';

function FilaUsuario(props) {
  const rol = props.usuario.rol || 'CLIENTE';
  const varianteRol = rol === 'ADMINISTRADOR'
    ? 'dark'
    : rol === 'VENDEDOR'
    ? 'warning'
    : 'secondary';

  return (
    <tr>
      <td className="fw-semibold">{props.usuario.nombreCompleto}</td>
      <td>{props.usuario.correo}</td>
      <td>
        <Etiqueta variante={varianteRol}>
          {rol}
        </Etiqueta>
      </td>
      <td className="text-center">
        <div className="d-inline-flex gap-1">
          {props.alEditar && (
            <Boton
              variante="outline-primary"
              tamano="sm"
              claseAdicional="py-1 px-2 w-auto"
              alHacerClic={() => props.alEditar(props.usuario)}
              texto="✏️"
            />
          )}
          {props.alVerHistorial && (
            <Boton
              variante="outline-secondary"
              tamano="sm"
              claseAdicional="py-1 px-2 w-auto"
              alHacerClic={() => props.alVerHistorial(props.usuario)}
              texto="📜 Historial"
            />
          )}
          {props.alEliminar && (
            <Boton
              variante="outline-danger"
              tamano="sm"
              claseAdicional="py-1 px-2 w-auto"
              alHacerClic={() => props.alEliminar(props.usuario)}
              texto="Eliminar"
            />
          )}
        </div>
      </td>
    </tr>
  );
}

export default FilaUsuario;
