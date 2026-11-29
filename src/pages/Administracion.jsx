import { useCallback, useEffect, useState } from 'react';
import { Container, Tab, Nav, Alert, Spinner } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import {
  listarProductos,
  guardarProducto,
  actualizarProducto,
  eliminarProducto
} from '../services/productoService';
import {
  listarCategorias,
  crearCategoria,
  actualizarCategoria
} from '../services/categoriaService';
import {
  listarUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} from '../services/usuarioService';
import { listarRoles } from '../services/rolService';
import {
  listarPedidos,
  actualizarEstadoPedido
} from '../services/pedidoService';
import {
  contarPedidosPorTipo,
  calcularMontoCompras,
  obtenerProductosMasSolicitados
} from '../utils/reportesUtils';
import useTituloPagina from '../hooks/useTituloPagina';
import useSesion from '../hooks/useSesion';
import { crearProductoRequestDto } from '../dto/producto.dto';
import { crearUsuarioRequestDto } from '../dto/usuario.dto';
import { obtenerMensajeError } from '../services/api';
import { verificarStockBajo } from '../utils/stockUtils';

import Boton from '../components/atoms/Boton';
import Etiqueta from '../components/atoms/Etiqueta';
import FormularioProducto from '../components/organisms/FormularioProducto';
import ResumenDashboard from '../components/organisms/ResumenDashboard';
import TablaInventario from '../components/organisms/TablaInventario';
import PanelCriticos from '../components/organisms/PanelCriticos';
import PanelSolicitudes from '../components/organisms/PanelSolicitudes';
import PanelCategorias from '../components/organisms/PanelCategorias';
import PanelUsuarios from '../components/organisms/PanelUsuarios';
import PanelReportes from '../components/organisms/PanelReportes';
import PerfilAdministrador from '../components/organisms/PerfilAdministrador';

const Administracion = () => {
  useTituloPagina('Panel de Administración - Ferretería Los Maestros');
  const { tieneRol, estaValidandoSesion } = useSesion();
  const tieneAcceso = tieneRol(['ADMINISTRADOR', 'VENDEDOR']);
  const esAdministrador = tieneRol(['ADMINISTRADOR']);

  const [productos, setProductos] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [errorRoles, setErrorRoles] = useState('');
  const [categorias, setCategorias] = useState(() => listarCategorias());
  const [estaCargando, setEstaCargando] = useState(true);
  const [erroresCarga, setErroresCarga] = useState({});
  const [pestanaActiva, setPestanaActiva] = useState('dashboard');

  useEffect(() => {
    if (estaValidandoSesion || !esAdministrador || !tieneAcceso) return undefined;
    let vigente = true;
    const cargarRoles = async () => {
      try {
        const lista = await listarRoles();
        if (vigente) setRoles(lista);
      } catch (error) {
        if (vigente) setErrorRoles(obtenerMensajeError(error));
      }
    };
    cargarRoles();
    return () => {
      vigente = false;
    };
  }, [esAdministrador, estaValidandoSesion, tieneAcceso]);

  const [productoEditando, setProductoEditando] = useState(null);
  const [mostrarFormularioProducto, setMostrarFormularioProducto] = useState(false);

  const [categoriaEditando, setCategoriaEditando] = useState(null);
  const [mostrarFormularioCategoria, setMostrarFormularioCategoria] = useState(false);

  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [mostrarFormularioUsuario, setMostrarFormularioUsuario] = useState(false);

  const [pedidoDetalle, setPedidoDetalle] = useState(null);
  const [usuarioHistorial, setUsuarioHistorial] = useState(null);

  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });
  const [filtroTexto, setFiltroTexto] = useState('');

  const cargarDatos = useCallback(async () => {
    const [resultadoProductos, resultadoUsuarios] = await Promise.allSettled([
      listarProductos(),
      esAdministrador ? listarUsuarios() : Promise.resolve([])
    ]);
    const listaProductos = resultadoProductos.status === 'fulfilled'
      ? Array.isArray(resultadoProductos.value)
        ? resultadoProductos.value
        : resultadoProductos.value?.content || []
      : [];
    const listaUsuarios = resultadoUsuarios.status === 'fulfilled'
      ? Array.isArray(resultadoUsuarios.value)
        ? resultadoUsuarios.value
        : resultadoUsuarios.value?.content || []
      : [];
    const [resultadoPedidos] = await Promise.allSettled([listarPedidos(listaUsuarios)]);
    const errores = {};

    if (resultadoProductos.status === 'rejected') {
      errores.productos = obtenerMensajeError(resultadoProductos.reason);
    }
    if (esAdministrador && resultadoUsuarios.status === 'rejected') {
      errores.usuarios = obtenerMensajeError(resultadoUsuarios.reason);
    }
    if (resultadoPedidos.status === 'rejected') {
      errores.pedidos = obtenerMensajeError(resultadoPedidos.reason);
    }

    setProductos(listaProductos);
    setUsuarios(esAdministrador ? listaUsuarios : []);
    setSolicitudes(resultadoPedidos.status === 'fulfilled'
      ? Array.isArray(resultadoPedidos.value)
        ? resultadoPedidos.value
        : resultadoPedidos.value?.content || []
      : []);
    const categoriasDisponibles = [
      ...listarCategorias(),
      ...listaProductos.map((producto) => producto.categoria).filter(Boolean)
    ];
    setCategorias(categoriasDisponibles.reduce((resultado, categoria) => {
      const nombre = String(categoria).trim();
      if (nombre && !resultado.some((existente) =>
        existente.toLocaleLowerCase('es-CL') === nombre.toLocaleLowerCase('es-CL')
      )) {
        resultado.push(nombre);
      }
      return resultado;
    }, []));
    setErroresCarga(errores);
  }, [esAdministrador]);

  useEffect(() => {
    if (estaValidandoSesion || !tieneAcceso) return undefined;
    let vigente = true;
    Promise.resolve()
      .then(() => cargarDatos())
      .catch((error) => {
        if (vigente) {
          setErroresCarga((actual) => ({
            ...actual,
            panel: obtenerMensajeError(error)
          }));
        }
      })
      .finally(() => {
        if (vigente) setEstaCargando(false);
      });
    return () => {
      vigente = false;
    };
  }, [cargarDatos, estaValidandoSesion, tieneAcceso]);

  const mostrarAlerta = (tipo, texto) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje({ tipo: '', texto: '' }), 4000);
  };

  const manejarEliminarUsuario = async (usuario) => {
    if (!esAdministrador) return;
    if (!window.confirm(`¿Estás seguro de que deseas eliminar a "${usuario.nombreCompleto}"?`)) return;
    try {
      await eliminarUsuario(usuario.id);
      mostrarAlerta('success', `Usuario "${usuario.nombreCompleto}" eliminado.`);
      await cargarDatos();
    } catch (error) {
      mostrarAlerta('danger', obtenerMensajeError(error));
    }
  };

  const manejarCambiarEstadoPedido = async (pedido, estado) => {
    try {
      await actualizarEstadoPedido(pedido.id, estado);
      mostrarAlerta('success', `El pedido ${pedido.folio} cambió a ${estado}.`);
      await cargarDatos();
    } catch (error) {
      mostrarAlerta('danger', obtenerMensajeError(error));
    }
  };

  const manejarGuardarProducto = async (datosProducto) => {
    try {
      const datosDto = crearProductoRequestDto(datosProducto);
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, datosDto);
        mostrarAlerta('success', `✓ Producto "${datosProducto.nombre}" actualizado correctamente.`);
      } else {
        await guardarProducto(datosDto);
        mostrarAlerta('success', `✓ Nuevo producto "${datosProducto.nombre}" agregado al catálogo.`);
      }
      setProductoEditando(null);
      setMostrarFormularioProducto(false);
      await cargarDatos();
    } catch (error) {
      mostrarAlerta('danger', obtenerMensajeError(error));
    }
  };

  const manejarEliminarProducto = async (id, nombre) => {
    if (!esAdministrador) return;
    if (window.confirm(`¿Estás seguro de que deseas desactivar el producto "${nombre}"?`)) {
      try {
        await eliminarProducto(id);
        mostrarAlerta('info', `Producto "${nombre}" desactivado.`);
        await cargarDatos();
      } catch (error) {
        mostrarAlerta('danger', obtenerMensajeError(error));
      }
    }
  };

  const manejarReponerStock = async (id, stockActual) => {
    const producto = productos.find((item) => item.id === id);
    if (!producto) return;
    try {
      await actualizarProducto(id, crearProductoRequestDto({ ...producto, stock: stockActual + 25 }));
      mostrarAlerta('success', 'Se han añadido +25 unidades al stock.');
      await cargarDatos();
    } catch (error) {
      mostrarAlerta('danger', obtenerMensajeError(error));
    }
  };

  const manejarReiniciar = () => {
    mostrarAlerta('warning', 'La restauración del catálogo no está disponible en el servicio del servidor.');
  };

  const manejarGuardarCategoria = async (nombreCategoria) => {
    try {
      if (categoriaEditando) {
        await actualizarCategoria(categoriaEditando, nombreCategoria);
        mostrarAlerta('success', `✓ Categoría actualizada a "${nombreCategoria}".`);
      } else {
        crearCategoria(nombreCategoria);
        mostrarAlerta('success', `✓ Nueva categoría "${nombreCategoria}" creada.`);
      }
      setCategoriaEditando(null);
      setMostrarFormularioCategoria(false);
      cargarDatos().catch((error) => mostrarAlerta('danger', obtenerMensajeError(error)));
    } catch (err) {
      mostrarAlerta('danger', err.message);
    }
  };

  const manejarGuardarUsuario = async (datosUsuario) => {
    try {
      const datosDto = crearUsuarioRequestDto(datosUsuario);
      if (usuarioEditando) {
        await actualizarUsuario(usuarioEditando.id, datosDto);
        mostrarAlerta('success', `✓ Usuario "${datosUsuario.nombreCompleto}" actualizado.`);
      } else {
        await crearUsuario(datosDto);
        mostrarAlerta('success', `✓ Nuevo usuario "${datosUsuario.nombreCompleto}" registrado.`);
      }
      setUsuarioEditando(null);
      setMostrarFormularioUsuario(false);
      await cargarDatos();
    } catch (error) {
      mostrarAlerta('danger', obtenerMensajeError(error));
    }
  };

  const productosFiltrados = productos.filter((p) =>
    (p.nombre || '').toLowerCase().includes(filtroTexto.toLowerCase()) ||
    (p.codigo || '').toLowerCase().includes(filtroTexto.toLowerCase()) ||
    (p.categoria || '').toLowerCase().includes(filtroTexto.toLowerCase())
  );
  const criticos = productos.filter((producto) =>
    verificarStockBajo(Number(producto.stock), Number(producto.stockMinimo))
  );

  const totalUnidades = productos.reduce((acc, p) => acc + (p.stock || 0), 0);
  const usuarioAdministrador = usuarios.find((usuario) => usuario.rol === 'ADMINISTRADOR');

  const pedidosHistorialUsuario = usuarioHistorial
    ? solicitudes.filter((pedido) => (pedido.correo || '').toLowerCase() === (usuarioHistorial.correo || '').toLowerCase())
    : [];

  if (estaValidandoSesion) {
    return <Container className="py-5 text-center"><Spinner animation="border" role="status" /><p className="mt-2">Validando sesión...</p></Container>;
  }
  if (!tieneAcceso) return <Navigate to="/" replace />;
  if (estaCargando) {
    return <Container className="py-5 text-center"><Spinner animation="border" role="status" /><p className="mt-2">Cargando administración...</p></Container>;
  }

  return (
    <Container fluid className="py-4 px-md-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 border-bottom pb-3">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="fs-3">⚙️</span>
            <h1 className="h3 fw-bold text-dark mb-0">Panel de Administración</h1>
            <Etiqueta variante="dark" esPildora={true} claseAdicional="ms-2">
              Bodega Central La Serena
            </Etiqueta>
          </div>
          <p className="text-muted small mb-0">
            Control de inventario, stock crítico, gestión de catálogo y usuarios autorizados.
          </p>
        </div>

        <div className="d-flex gap-2 mt-2 mt-md-0">
          <Boton
            texto="🔄 Restablecer Datos"
            variante="outline-secondary"
            tamano="sm"
            alHacerClic={manejarReiniciar}
            claseAdicional="px-3 w-auto"
          />
          <Boton
            texto="➕ Nuevo Producto"
            variante="warning"
            tamano="sm"
            alHacerClic={() => {
              setProductoEditando(null);
              setMostrarFormularioProducto(true);
              setPestanaActiva('catalogo');
            }}
            claseAdicional="px-3 w-auto"
          />
        </div>
      </div>

      {mensaje.texto && (
        <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje({ tipo: '', texto: '' })}>
          {mensaje.texto}
        </Alert>
      )}
      {Object.entries(erroresCarga).map(([recurso, error]) => (
        <Alert key={recurso} variant="danger">
          Error al cargar {recurso}: {error}
        </Alert>
      ))}

      <Tab.Container activeKey={pestanaActiva} onSelect={(k) => setPestanaActiva(k)}>
        <Nav variant="tabs" className="mb-4">
          <Nav.Item>
            <Nav.Link eventKey="dashboard" className="fw-semibold text-dark">
               Dashboard
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="catalogo" className="fw-semibold text-dark">
               Catálogo ({productos.length})
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="criticos" className="fw-semibold text-danger">
               Ítems críticos ({criticos.length})
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="solicitudes" className="fw-semibold text-dark">
               Solicitudes ({solicitudes.length})
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="categorias" className="fw-semibold text-dark">
               Categorías ({categorias.length})
            </Nav.Link>
          </Nav.Item>
          {esAdministrador && (
            <Nav.Item>
              <Nav.Link eventKey="usuarios" className="fw-semibold text-dark">
                👥 Usuarios ({usuarios.length})
              </Nav.Link>
            </Nav.Item>
          )}
          <Nav.Item>
            <Nav.Link eventKey="reportes" className="fw-semibold text-dark">
               Reportes
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="perfil" className="fw-semibold text-dark">
               Perfil
            </Nav.Link>
          </Nav.Item>
        </Nav>

        <Tab.Content>
          <Tab.Pane eventKey="dashboard">
            <ResumenDashboard
              cantidadProductos={productos.length}
              cantidadCategorias={categorias.length}
              cantidadCriticos={criticos.length}
              totalUnidades={totalUnidades}
              cantidadUsuarios={usuarios.length}
              criticos={criticos}
              usuarioAdministrador={usuarioAdministrador}
              alCambiarPestana={setPestanaActiva}
              alReponerStock={manejarReponerStock}
            />
          </Tab.Pane>

          <Tab.Pane eventKey="catalogo">
            {mostrarFormularioProducto && (
              <div className="mb-4">
                <FormularioProducto
                  productoAEditar={productoEditando}
                  categorias={categorias}
                  alGuardar={manejarGuardarProducto}
                  alCancelar={() => {
                    setMostrarFormularioProducto(false);
                    setProductoEditando(null);
                  }}
                />
              </div>
            )}

            <TablaInventario
              productos={productosFiltrados}
              filtroTexto={filtroTexto}
              alCambiarFiltro={setFiltroTexto}
              alNuevoProducto={() => {
                setProductoEditando(null);
                setMostrarFormularioProducto(true);
              }}
              alEditarProducto={(item) => {
                setProductoEditando(item);
                setMostrarFormularioProducto(true);
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              alEliminarProducto={manejarEliminarProducto}
              puedeEliminar={esAdministrador}
            />
          </Tab.Pane>

          <Tab.Pane eventKey="criticos">
            <PanelCriticos
              criticos={criticos}
              alReponerStock={manejarReponerStock}
            />
          </Tab.Pane>

          <Tab.Pane eventKey="solicitudes">
            <PanelSolicitudes
              solicitudes={solicitudes}
              pedidoDetalle={pedidoDetalle}
              alVerDetalle={(pedido) => setPedidoDetalle(pedido)}
              alVolverSolicitudes={() => setPedidoDetalle(null)}
              alCambiarEstado={manejarCambiarEstadoPedido}
            />
          </Tab.Pane>

          <Tab.Pane eventKey="categorias">
            <PanelCategorias
              categorias={categorias}
              mostrarFormularioCategoria={mostrarFormularioCategoria}
              categoriaEditando={categoriaEditando}
              alNuevaCategoria={() => {
                setCategoriaEditando(null);
                setMostrarFormularioCategoria(true);
              }}
              alGuardarCategoria={manejarGuardarCategoria}
              alCancelarCategoria={() => {
                setMostrarFormularioCategoria(false);
                setCategoriaEditando(null);
              }}
              alEditarCategoria={(cat) => {
                setCategoriaEditando(cat);
                setMostrarFormularioCategoria(true);
              }}
            />
          </Tab.Pane>

          {esAdministrador && (
            <Tab.Pane eventKey="usuarios">
            <PanelUsuarios
              usuarios={usuarios}
              roles={roles}
              errorRoles={errorRoles}
              mostrarFormularioUsuario={mostrarFormularioUsuario}
              usuarioEditando={usuarioEditando}
              usuarioHistorial={usuarioHistorial}
              pedidosHistorialUsuario={pedidosHistorialUsuario}
              alNuevoUsuario={() => {
                setUsuarioEditando(null);
                setMostrarFormularioUsuario(true);
              }}
              alGuardarUsuario={manejarGuardarUsuario}
              alEliminarUsuario={manejarEliminarUsuario}
              alCancelarUsuario={() => {
                setMostrarFormularioUsuario(false);
                setUsuarioEditando(null);
              }}
              alEditarUsuario={(usr) => {
                setUsuarioEditando(usr);
                setMostrarFormularioUsuario(true);
              }}
              alVerHistorial={(usr) => setUsuarioHistorial(usr)}
              alVolverUsuarios={() => setUsuarioHistorial(null)}
              alVerDetallePedido={(pedido) => {
                setPedidoDetalle(pedido);
                setPestanaActiva('solicitudes');
              }}
            />
            </Tab.Pane>
          )}

          <Tab.Pane eventKey="reportes">
            <PanelReportes
              conteoPedidos={contarPedidosPorTipo(solicitudes)}
              montoTotalCompras={calcularMontoCompras(solicitudes)}
              productosMasSolicitados={obtenerProductosMasSolicitados(solicitudes)}
            />
          </Tab.Pane>

          <Tab.Pane eventKey="perfil">
            <PerfilAdministrador usuario={usuarioAdministrador} />
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </Container>
  );
};

export default Administracion;
