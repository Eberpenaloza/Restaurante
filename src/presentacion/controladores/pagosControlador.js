const pagoService = require('../../negocio/servicios/pagoService');

exports.registrar = async (req, res) => { await pagoService.registrar(req.body || {}); res.json({ ok: true }); };
exports.comprobantes = async (req, res) => res.json(await pagoService.listarComprobantes());
