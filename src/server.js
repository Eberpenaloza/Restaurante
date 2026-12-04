// Punto de arranque: levanta el servidor HTTP
const app = require('./app');
const authService = require('./negocio/servicios/authService');
const { PUERTO } = require('./config');

setInterval(authService.limpiarVencidas, 10 * 60 * 1000).unref();

app.listen(PUERTO, '127.0.0.1', () => console.log('Sistema en http://localhost:' + PUERTO));
