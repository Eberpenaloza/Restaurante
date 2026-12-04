// Envuelve controladores async: cualquier error pasa al manejador central
exports.wrap = f => (req, res, next) => f(req, res, next).catch(next);

exports.manejadorErrores = (e, req, res, next) =>
  res.status(e.status || 400).json({ error: e.sqlMessage || e.message });
