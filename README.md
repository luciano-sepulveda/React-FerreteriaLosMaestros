# Nombre del equipo

Ferretería Los Maestros Con React

## Integrantes

| Nombre completo | Correo institucional |
| --- | --- |
| Luciano Sepulveda Valdes | luci.sepulveda@duocuc.cl |

## Caso

Ferretería Los Maestros.

## Descripción del caso

Ferretería Los Maestros es un negocio familiar de La Serena, con 22 años de trayectoria, que vende materiales de construcción, herramientas y artículos de ferretería general a particulares y contratistas. La ferretería funcionaba con procesos manuales, lo que llevaba a problemas y errores como vender productos sin stock, más de 40 llamadas diarias solo para hacer cotizaciones y problemas en los pagos.

El sistema digitaliza la consulta de stock en tiempo real, el flujo de pedidos (retiro en tienda o despacho), el control de cuentas corrientes de contratistas y la administración de usuarios y roles.

## Proyecto

Aplicación frontend para el catálogo, las compras y la administración de la Ferretería Los Maestros.

## Backend

Repositorio Spring Boot: [FerreteriaLosMaestrosBackend](https://github.com/luciano-sepulveda/FerreteriaLosMaestrosBackend)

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

Configura la URL base de la API en `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

Instala dependencias e inicia el servidor de desarrollo:

```bash
npm install
npm run dev
```

Ejecuta las pruebas, genera el informe de cobertura y compila para producción:

```bash
npm run test:run
npm run test:cov
npm run build
```

## Sesión y roles

El token de acceso y los datos del usuario se guardan en `sessionStorage`. Al recargar la aplicación, la sesión se restaura validando el token con `GET /auth/perfil`. Al cerrar sesión o recibir una respuesta HTTP 401, se eliminan los datos de sesión.

`sessionStorage` limita la persistencia a la pestaña y los datos se pierden al cerrarla. Además, el token sigue siendo accesible desde JavaScript; una vulnerabilidad XSS podría permitir que un script malicioso lo lea. Una alternativa es guardar la sesión en una cookie `HttpOnly` con `SameSite` y aplicar protección CSRF en las solicitudes que modifican datos.

| Rol | Qué ve | Qué puede hacer |
| --- | --- | --- |
| ADMINISTRADOR | Sitio público y panel de administración completo, incluida la pestaña Usuarios | Gestionar productos e inventario, desactivar productos, gestionar usuarios y roles, revisar pedidos y cambiar sus estados |
| VENDEDOR | Sitio público y panel de administración sin la pestaña Usuarios | Gestionar productos y stock, revisar pedidos y cambiar sus estados; no puede desactivar productos |
| CLIENTE | Catálogo, ofertas, detalles de productos y carrito | Comprar y revisar el contenido público; no ve controles de administración y no puede acceder al panel |

## Material complementario ERS2

https://docs.google.com/document/d/1Gh91Q_U7tulzz5iQi-vL2zBv6b06waYbvyVzYlDONYM/edit?tab=t.0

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
