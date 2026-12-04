const mesaService = require('../../negocio/servicios/mesaService');

exports.listar = async (req, res) => res.json(await mesaService.listarMesas());
exports.catalogo = async (req, res) => res.json(await mesaService.catalogo());
