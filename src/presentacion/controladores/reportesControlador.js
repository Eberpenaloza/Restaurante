const reporteService = require('../../negocio/servicios/reporteService');

exports.obtener = async (req, res) => res.json(await reporteService.obtener(req.params.v));
