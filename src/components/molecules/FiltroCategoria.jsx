import Boton from '../atoms/Boton';

function FiltroCategoria(props) {
  const listaCategorias = props.categorias || [];

  return (
    <div className="d-flex flex-wrap gap-2 mb-4">
      <Boton
        tipo="button"
        variante={!props.categoriaSeleccionada ? 'dark' : 'outline-secondary'}
        tamano="sm"
        claseAdicional="w-auto px-3"
        alHacerClic={() => props.alSeleccionarCategoria && props.alSeleccionarCategoria('')}
        texto="Todas las categorías"
      />

      {listaCategorias.map((categoria) => {
        const nombre = typeof categoria === 'string' ? categoria : categoria.nombre;
        const estaActiva = props.categoriaSeleccionada === nombre;
        return (
          <Boton
            key={typeof categoria === 'string' ? categoria : categoria.id}
            tipo="button"
            variante={estaActiva ? 'warning' : 'outline-secondary'}
            tamano="sm"
            claseAdicional={`w-auto px-3 ${estaActiva ? 'text-dark' : ''}`}
            alHacerClic={() => props.alSeleccionarCategoria && props.alSeleccionarCategoria(nombre)}
            texto={nombre}
          />
        );
      })}
    </div>
  );
}

export default FiltroCategoria;
