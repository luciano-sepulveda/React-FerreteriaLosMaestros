import Boton from '../atoms/Boton';
import Etiqueta from '../atoms/Etiqueta';

function FilaCategoria(props) {
  const objeto = typeof props.categoria === 'object' ? props.categoria : { id: props.categoria, nombre: props.categoria };
  return (
    <tr>
      <td>
        <Etiqueta variante="light">{objeto.nombre}</Etiqueta>
      </td>
      <td>{objeto.descripcion || ''}</td>
      <td>{objeto.padreNombre || ''}</td>
      <td>{objeto.cantidadProductos ?? 0}</td>
      <td className="text-end">
        <Boton
          variante="outline-primary"
          tamano="sm"
          claseAdicional="py-1 px-2 w-auto"
          alHacerClic={() => props.alEditar && props.alEditar(props.categoria)}
          texto=" Editar"
        />
        {props.alEliminar && (
          <Boton
            variante="outline-danger"
            tamano="sm"
            claseAdicional="py-1 px-2 w-auto ms-2"
            alHacerClic={() => props.alEliminar(props.categoria)}
            texto="Eliminar"
          />
        )}
      </td>
    </tr>
  );
}

export default FilaCategoria;
