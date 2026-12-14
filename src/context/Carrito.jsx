import { useState, useEffect } from 'react';
import { CarritoContext } from './CarritoContexto';
import useCatalogo from '../hooks/useCatalogo';

const CLAVE_ALMACENAMIENTO = 'ferreteria_los_maestros_carrito';

function obtenerStockDisponible(producto) {
  const stock = Number(producto.stock);
  return Number.isFinite(stock) ? stock : 999;
}

function obtenerPrecioProducto(producto) {
  const precio = Number(producto.precioVenta ?? producto.precio);
  return Number.isFinite(precio) ? precio : 0;
}

function normalizarElementoCarrito(elemento) {
  const productoOriginal = elemento.producto || elemento;
  const id = Number(elemento.id ?? productoOriginal.id);
  const precio = obtenerPrecioProducto(productoOriginal);
  const cantidad = Number(elemento.cantidad);
  const cantidadValida = Number.isFinite(cantidad) ? cantidad : 0;

  return {
    ...elemento,
    id: Number.isFinite(id) ? id : productoOriginal.id,
    cantidad: cantidadValida,
    subtotal: cantidadValida * precio,
    producto: {
      ...productoOriginal,
      id: Number.isFinite(id) ? id : productoOriginal.id,
      stock: Number.isFinite(Number(productoOriginal.stock)) ? Number(productoOriginal.stock) : 0,
      precio,
      precioVenta: precio
    }
  };
}

export function CarritoProvider(props) {
  const catalogo = useCatalogo();
  const [avisoCatalogo, setAvisoCatalogo] = useState('');
  const [elementosCarrito, setElementosCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
      return guardado ? JSON.parse(guardado).map(normalizarElementoCarrito) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(elementosCarrito));
    } catch {
      return;
    }
  }, [elementosCarrito]);

  useEffect(() => {
    const manejarStorage = (evento) => {
      if (evento.key !== CLAVE_ALMACENAMIENTO) return;
      try {
        setElementosCarrito(evento.newValue ? JSON.parse(evento.newValue).map(normalizarElementoCarrito) : []);
      } catch {
        setElementosCarrito([]);
      }
    };
    window.addEventListener('storage', manejarStorage);
    return () => window.removeEventListener('storage', manejarStorage);
  }, []);

  useEffect(() => {
    if (!catalogo?.productos?.length) return;
    const temporizador = window.setTimeout(() => {
      setElementosCarrito((actual) => {
        const ajustados = [];
        for (const item of actual) {
          const producto = catalogo.productos.find((candidato) => Number(candidato.id) === Number(item.id));
          if (!producto || producto.activo === false || Number(producto.stock) <= 0) {
            setAvisoCatalogo('Se quitó un producto del carrito porque ya no está disponible.');
            continue;
          }
          if (Number(item.cantidad) > Number(producto.stock)) {
            ajustados.push(normalizarElementoCarrito({ ...item, producto, cantidad: Number(producto.stock) }));
            setAvisoCatalogo('Se ajustó una cantidad al stock disponible.');
          } else {
            ajustados.push(normalizarElementoCarrito({ ...item, producto }));
          }
        }
        return ajustados;
      });
    }, 0);
    return () => window.clearTimeout(temporizador);
  }, [catalogo?.productos]);

  const agregarAlCarrito = (producto, cantidad = 1) => {
    if (!producto || cantidad <= 0 || obtenerStockDisponible(producto) <= 0) return;

    setElementosCarrito((elementosPrevios) => {
      const precioUnitario = obtenerPrecioProducto(producto);
      const indiceExistente = elementosPrevios.findIndex(
        (item) => item.producto.id === producto.id
      );

      if (indiceExistente >= 0) {
        const itemActual = elementosPrevios[indiceExistente];
        const nuevaCantidad = Math.min(
          itemActual.cantidad + cantidad,
          obtenerStockDisponible(producto)
        );
        const listaActualizada = [...elementosPrevios];
        listaActualizada[indiceExistente] = {
          ...itemActual,
          id: Number(producto.id),
          cantidad: nuevaCantidad,
          subtotal: nuevaCantidad * precioUnitario
        };
        return listaActualizada;
      }

      const cantidadValida = Math.min(cantidad, obtenerStockDisponible(producto));
      const nuevoElemento = {
        id: Number(producto.id),
        producto,
        cantidad: cantidadValida,
        subtotal: cantidadValida * precioUnitario
      };
      return [...elementosPrevios, nuevoElemento];
    });
  };

  const actualizarCantidad = (idProducto, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(idProducto);
      return;
    }

    setElementosCarrito((elementosPrevios) =>
      elementosPrevios.map((item) => {
        if (item.producto.id === idProducto) {
          const precioUnitario = obtenerPrecioProducto(item.producto);
          const cantidadAjustada = Math.min(
            nuevaCantidad,
            obtenerStockDisponible(item.producto)
          );
          return {
            ...item,
            cantidad: cantidadAjustada,
            subtotal: cantidadAjustada * precioUnitario
          };
        }
        return item;
      })
    );
  };

  const eliminarDelCarrito = (idProducto) => {
    setElementosCarrito((elementosPrevios) =>
      elementosPrevios.filter((item) => item.producto.id !== idProducto)
    );
  };

  const vaciarCarrito = () => {
    setElementosCarrito([]);
  };

  const cantidadTotalArticulos = elementosCarrito.reduce(
    (acumulador, item) => acumulador + item.cantidad,
    0
  );

  const totalPagar = elementosCarrito.reduce(
    (acumulador, item) => acumulador + item.subtotal,
    0
  );

  const subtotalNeto = Math.round(totalPagar / 1.19);
  const montoIva = totalPagar - subtotalNeto;

  return (
    <CarritoContext.Provider
      value={{
        elementosCarrito,
        agregarAlCarrito,
        actualizarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        cantidadTotalArticulos,
        subtotalNeto,
        montoIva,
        totalPagar,
        avisoCatalogo,
        limpiarAvisoCatalogo: () => setAvisoCatalogo('')
      }}
    >
      {props.children}
    </CarritoContext.Provider>
  );
}
