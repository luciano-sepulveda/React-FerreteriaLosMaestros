# Ferretería Los Maestros

## Integrantes

| Nombre completo | Correo institucional |
| --- | --- |
| Luciano Sepulveda Valdes | luci.sepulveda@duocuc.cl |

- Link video EXT: https://drive.google.com/drive/folders/1Z7rhouj-i3PjnG6CXs6-PIOr-AuFWgX9
- Enlace Carpeta Drive CON TODA LA DOCUMENTACION : https://drive.google.com/drive/folders/1Ohfo5ks348yBIH9QcuKaWfnINH91GmTV

## Qué armé

Armé el frontend del caso Ferretería Los Maestros como una aplicación React para particulares y contratistas de La Serena. Aquí se puede recorrer el catálogo, consultar stock, crear cotizaciones y pedidos, seguir pedidos, revisar comprobantes, actualizar el perfil y usar la administración según el rol.

La tienda tiene más de 20 años de trayectoria y atiende materiales de construcción, herramientas y ferretería general. El objetivo fue ordenar el trabajo de bodega y ventas sin obligar a recargar la página.

## Material complementario

- Documentación del proyecto
- Video de presentación EFT
- [Backend Spring Boot](https://github.com/luciano-sepulveda/FerreteriaLosMaestrosBackend)
- Swagger: se puede configurar desde la URL pública del backend.
- Frontend desplegado: 98.82.245.37.

## Tecnologías

- React 19
- Vite
- React Bootstrap
- React Router
- Axios
- Leaflet y React Leaflet
- Vitest

## Sesión y roles

Guardo el token y los datos visibles del usuario en `sessionStorage` para mantenerlos durante la pestaña. Al recargar se valida la sesión con `GET /auth/perfil`. Si llega HTTP 401, el contexto limpia la sesión y devuelve a inicio de sesión.

`sessionStorage` reduce el alcance a una pestaña, pero no protege el token frente a un ataque XSS. Por eso el proyecto todavía necesita el cuidado habitual de React: no insertar HTML sin validar, minimizar scripts externos y confiar siempre en las validaciones del backend.

| Rol | Qué puede hacer |
| --- | --- |
| ADMINISTRADOR | Sitio público, administración completa, usuarios, categorías, productos, críticos, cuentas corrientes, pedidos y reportes |
| VENDEDOR | Sitio público, administración sin usuarios ni categorías, productos, críticos, pedidos y reportes |
| CLIENTE | Catálogo, ofertas, carrito, perfil, cuenta corriente propia, mis pedidos y comprobantes |

## Cómo se mantiene todo actualizado

Implementé un sondeo automático con `useSondeo`. Los productos se consultan cada 10 segundos, los pedidos cada 8 segundos, los usuarios y reportes cada 30 segundos. La pestaña oculta pausa el sondeo y al volver, recuperar el foco o volver a estar online se hace una carga inmediata.

Los productos y categorías viven en `CatalogoProvider`, dentro de la sesión. Las páginas públicas leen ese contexto, así que una edición hecha en administración aparece sin recargar. Si una carga falla mientras ya existen datos, se conserva lo anterior y se muestra un aviso discreto de reintento.

## Cómo se conecta con el backend

Una compra empieza en el carrito. El formulario elige retiro o despacho. Para despacho usa el mapa de cobertura y obliga a elegir una ubicación cubierta y escribir la dirección. El cliente puede consultar su cuenta corriente antes de marcar el pago pendiente a fin de mes.

Luego el frontend crea el DTO del pedido y llama a `pedidoService`. El servidor valida cobertura y stock, calcula neto, IVA, despacho y total, y descuenta el stock cuando corresponde. Cotización y pedido se diferencian con el tipo enviado al contrato.

Después se consulta `GET /pedidos/{id}/comprobante` y el comprobante se renderiza con los datos reales del servidor. `obtenerMensajeError` presenta mensajes de Axios para respuesta, red o timeout y especialmente para códigos 400, 401, 403, 404 y 409.

## Categorías y productos

Las categorías ahora vienen de `/categorias`, no de archivos locales ni `sessionStorage`. La categoría padre incluye sus subcategorías al filtrar el catálogo. Los formularios de producto envían `categoriaId`.

## Cuenta corriente y perfil

El perfil usa `PUT /auth/perfil`, acepta RUT validado con dígito verificador y permite cambiar la clave solo entregando la clave actual. El perfil y Mis pedidos muestran saldo, límite y disponible cuando la cuenta corriente está habilitada.

## Mapa y cobertura

Usé Leaflet y React Leaflet. `MapaUbicacion` muestra la sucursal y permite abrir direcciones en Google Maps. `MapaCobertura` muestra el radio de despacho y consulta `/cobertura/verificar` al seleccionar un punto.

## Configuración

Instala las dependencias y crea `.env` con:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

Ejecuta:

```bash
npm install
npm run dev
```

Pruebas:

```bash
npm run lint
npm run test:run
npm run test:cov
npm run build
```

Los resultados reales quedan en `evidencia/`.

## Evidencia

- 27 pruebas pasando.
- Cobertura global: 21.07% de statements y 21.24% de líneas.

## Bitácora real por fecha

| Fecha | Qué pasó |
| --- | --- |
| 2026-11-29 | Ajusté usuario, sesión y el frontend de administración. |
| 2026-11-28 | Corrigí carrito, autenticación, roles, precios y pedidos con Axios y DTO. |
| 2026-11-21 | Modifiqué componentes y props de la interfaz. |
| 2026-11-07 | Limpié información sensible y dejé la estructura base preparada para despliegue. |
| 2026-10-25 | Integré pruebas unitarias y corrijo errores encontrados por lint y ejecución. |
| 2026-10-24 | Ajusté moléculas y componentes colapsados. |
| 2026-10-18 | Construí panel de administración, blog, contacto, nosotros, registro y navegación de catálogo/carrito. |
| 2026-10-14 | Creé las rutas principales, Login, Inicio, Catálogo, navbar y validaciones. |
| 2026-10-08 | Fusioné la estructura de átomos y moléculas. |
| 2026-10-07 | Organicé componentes, rutas y utilidades de precio y stock. |
| 2026-10-01 | Subí la primera versión del proyecto. |
| 2026-09-30 | Preparé la primera subida funcional del repositorio. |
| 2026-09-24 | Creé el repositorio inicial. |
