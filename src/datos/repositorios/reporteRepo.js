const { q } = require('../../config/db');

// El nombre de la vista ya viene validado por la capa de negocio (lista blanca)
exports.ejecutarVista = vista => q(`SELECT * FROM ${vista}`);
