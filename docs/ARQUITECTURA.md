# Arquitectura propuesta

**Monolítica modular en tres capas (N-capas), modelo cliente-servidor.**

- **Monolítica:** un solo programa Node.js (`npm start`) que sirve la web y la API.
- **Modular:** cada función (auth, mesas, ventas, pagos, reportes) tiene su propio servicio, controlador y repositorio.
- **Tres capas:** Presentación, Negocio y Datos.
- **Cliente-servidor:** el navegador (`public/`) pide datos por HTTP/JSON al servidor; el servidor consulta MySQL.

## Flujo de una venta
1. `public/index.html` envía `POST /api/ventas`.
2. `rutas/api.js` → `ventasControlador.emitir` (Presentación).
3. `ventaService.emitir`: valida, toma precios de la BD, calcula IGV, abre turno/transacción (Negocio).
4. `ventaRepo`, `catalogoRepo`, `mesaRepo`: ejecutan el SQL (Datos).
5. Respuesta JSON con serie, número y total.

## Dónde se hace cada cosa
| Tema | Capa | Archivo |
|---|---|---|
| Cookies, sesión, roles | Presentación | `middlewares/auth.js` |
| Códigos HTTP de error | Presentación | `middlewares/errores.js` |
| Reglas: IGV, factura con RUC, turno abierto, límite de intentos | Negocio | `servicios/*.js` |
| SQL y procedimiento `sp_registrar_pago` | Datos | `repositorios/*.js` |
| Conexión y transacciones | Config | `config/db.js` |
