# Sistema para Restaurantes (aplicación web local)

Arquitectura **monolítica modular en tres capas (N-capas)** con modelo **cliente-servidor**.
Requisitos: Node.js 20 o superior y la base `restaurante` creada con `BD_Restaurante_MySQL.sql`.

## Puesta en marcha
1. Abre una terminal en esta carpeta y ejecuta `npm install`.
2. Copia `.env.example` como `.env` y escribe tu contraseña de MySQL en `DB_PASSWORD`.
3. Crea un usuario de acceso: `npm run crear-usuario`
4. Ejecuta `npm start` y abre http://localhost:3000

## Estructura
```
sistema-restaurante/
├── public/                     CLIENTE (navegador): index.html, login.html, img/
├── src/
│   ├── server.js               arranque del servidor
│   ├── app.js                  ensambla Express (rutas, sesión, errores)
│   ├── config/                 configuración y pool MySQL
│   ├── presentacion/           CAPA 1 · Presentación (HTTP)
│   │   ├── rutas/              api.js
│   │   ├── controladores/      reciben la petición y responden JSON
│   │   ├── middlewares/        sesión, roles, manejo de errores
│   │   └── vistas/             barra de usuario inyectada en index.html
│   ├── negocio/                CAPA 2 · Lógica de negocio
│   │   ├── servicios/          auth, venta, pago, mesa, reporte
│   │   └── errores.js          ErrorNegocio
│   └── datos/                  CAPA 3 · Acceso a datos
│       └── repositorios/       consultas SQL (MySQL)
├── scripts/crear-usuario.js    utilidad de consola
└── docs/ARQUITECTURA.md
```
Regla: cada capa solo llama a la de abajo (presentación → negocio → datos → MySQL).

## Pestañas
Mesas (estado), Nueva venta (pedido y boleta o factura), Cobros (soles, dólares o tarjeta, incluidos los combinados) y Reportes (vistas del SQL).

## Recomendado
No uses `root` para la aplicación. Crea un usuario limitado en Workbench:
`CREATE USER 'rest_app'@'localhost' IDENTIFIED BY 'tu_clave'; GRANT SELECT,INSERT,UPDATE,EXECUTE ON restaurante.* TO 'rest_app'@'localhost';`
y ponlo en `.env` (DB_USER y DB_PASSWORD).

## Limitaciones
La venta no descuenta stock de insumos por receta, no divide cuentas ni une mesas, no imprime tickets. Las sesiones se guardan en memoria (se pierden al reiniciar).
