import useSondeo from '../hooks/useSondeo';
import { listarProductos } from '../services/productoService';
import { listarCategorias } from '../services/categoriaService';
import { intervaloProductosMs } from '../utils/configuracionSondeo';
import { CatalogoContext } from './CatalogoContexto';

export function CatalogoProvider(props) {
  const productosSondeo = useSondeo(
    async (signal) => listarProductos(signal),
    { intervaloMs: intervaloProductosMs }
  );
  const categoriasSondeo = useSondeo(
    async (signal) => listarCategorias(signal),
    { intervaloMs: intervaloProductosMs }
  );
  const cargarTodo = async () => {
    await Promise.all([productosSondeo.refrescar(), categoriasSondeo.refrescar()]);
  };

  return (
    <CatalogoContext.Provider value={{
      productos: productosSondeo.datos || [],
      categorias: categoriasSondeo.datos || [],
      cargando: productosSondeo.cargando || categoriasSondeo.cargando,
      error: productosSondeo.error || categoriasSondeo.error,
      ultimaActualizacion: productosSondeo.ultimaActualizacion || categoriasSondeo.ultimaActualizacion,
      refrescar: cargarTodo
    }}>
      {props.children}
    </CatalogoContext.Provider>
  );
}
