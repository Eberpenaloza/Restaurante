// Configuración central de la aplicación
const path = require('path');
const RAIZ = path.join(__dirname, '..', '..');

module.exports = {
  PUERTO: process.env.PORT || 3000,
  PUBLIC: path.join(RAIZ, 'public'),
  SESION_MS: 8 * 60 * 60 * 1000, // 8 horas sin actividad
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'restaurante'
  }
};
