const ventaService = require('../../negocio/servicios/ventaService');

exports.emitir = async (req, res) => res.json(await ventaService.emitir(req.body || {}));
