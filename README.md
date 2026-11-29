# Ferretería Los Maestros: frontend

## Integrantes

| Nombre completo | Correo institucional |
| --- | --- |
| Luciano Sepulveda Valdes | luci.sepulveda@duocuc.cl |

## Caso

Ferretería Los Maestros.

## Descripción del caso

Trabajé sobre el caso de una ferretería familiar de La Serena, con 22 años de trayectoria, que vende materiales de construcción, herramientas y artículos de ferretería general a particulares y contratistas. Antes de digitalizar sus procesos, la atención manual podía provocar errores de stock, más de 40 llamadas diarias para cotizar y dificultades con los pagos.

Quise que la aplicación ayudara a consultar el stock, gestionar pedidos para retiro o despacho, llevar el control de las cuentas corrientes de contratistas y administrar usuarios y roles.

## Proyecto

Armé el frontend para recorrer el catálogo, comprar productos y administrar la Ferretería Los Maestros.

## Backend

[Backend Spring Boot](https://github.com/luciano-sepulveda/FerreteriaLosMaestrosBackend)

## Tecnologías

- React
- Vite
- React Bootstrap
- React Router
- Axios
- Vitest

## Estructura del proyecto

```text
src/
├── App.jsx
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── context/
├── data/
├── dto/
│   ├── autenticacion.dto.js
│   ├── pedido.dto.js
│   ├── producto.dto.js
│   └── usuario.dto.js
├── hooks/
├── pages/
├── services/
│   ├── api.js
│   ├── autenticacionService.js
│   ├── pedidoService.js
│   ├── productoService.js
│   ├── rolService.js
│   └── usuarioService.js
└── utils/
```

## Configuración y ejecución

Creé un archivo `.env` en la raíz y ahí configuro la URL base del backend con `VITE_API_URL`. Para trabajar en local uso:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

Cuando quiero conectar con el backend desplegado, uso:

```env
VITE_API_URL=http://52.200.244.214:8080/api/v1
```

El frontend desplegado está en: [URL_FRONTEND_DESPLEGADO]

Instalo las dependencias e inicio Vite con:

```bash
npm install
npm run dev
```

Para comprobar el proyecto, ejecuto:

```bash
npm run lint
npm run test:run
npm run build
```

## Cómo se conecta con el backend

Cuando alguien compra, primero arma su carrito. La página `Carrito` llama a `pedidoService`, que envía la solicitud usando Axios a través de la instancia compartida de `api.js`. El DTO de entrada manda solamente `productoId` y `cantidad` por cada detalle; el servidor valida el stock disponible y calcula el total. Después, la respuesta vuelve a la pantalla para mostrar la confirmación. El precio y el rol los decide el servidor, no el navegador.

## Cómo manejo los errores

Si el servidor responde con un error, muestro el mensaje que devuelve el backend. Si la solicitud tarda más de 10 segundos, aviso que se agotó el tiempo de espera. Si no llega ninguna respuesta, indico que puede estar apagado el backend o haber un problema de CORS. Cuando recibo un 401, se limpia la sesión y la persona vuelve al login.

## Sesión y roles

Guardé el token de acceso y los datos del usuario en `sessionStorage`. Al recargar la aplicación, restauro la sesión y valido el token con `GET /auth/perfil`. Al cerrar sesión o recibir una respuesta HTTP 401, borro esos datos.

Elegí `sessionStorage` porque la sesión se limita a la pestaña y desaparece al cerrarla. También consideré el riesgo: como JavaScript puede leer sus valores, una vulnerabilidad XSS podría exponer el token. Una alternativa más segura sería usar una cookie `HttpOnly` con `SameSite` y aplicar protección CSRF en las solicitudes que modifican datos.

| Rol | Qué ve | Qué puede hacer |
| --- | --- | --- |
| ADMINISTRADOR | Sitio público y panel de administración completo, incluida la pestaña Usuarios | Gestionar productos e inventario, desactivar productos, gestionar usuarios y roles, revisar pedidos y cambiar sus estados |
| VENDEDOR | Sitio público y panel de administración sin la pestaña Usuarios | Gestionar productos y stock, revisar pedidos y cambiar sus estados; no puede desactivar productos |
| CLIENTE | Catálogo, ofertas, detalles de productos y carrito | Comprar y revisar el contenido público; no ve controles de administración y no puede acceder al panel |

## Material complementario ERS2

[Documento de especificación de requisitos](https://docs.google.com/document/d/1Gh91Q_U7tulzz5iQi-vL2zBv6b06waYbvyVzYlDONYM/edit?tab=t.0)

## Pruebas

Probé el proyecto con 27 pruebas distribuidas en 17 archivos y todas pasan. Dejé la evidencia en la carpeta `evidencia/`.

## Bitácora

| Integrante | Trabajo |
| --- | --- |
| Luciano-Sepulveda | Pedidos |
| Luciano-Sepulveda | Pantalla de error |
| Luciano-Sepulveda | Sesión y usuarios |
| Luciano-Sepulveda | Panel de administración |
| Luciano-Sepulveda | Limpieza |
| Luciano-Sepulveda | Corrección de errores de lint |
| Luciano-Sepulveda | Pruebas unitarias |
