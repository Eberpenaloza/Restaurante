const authService = require('../../negocio/servicios/authService');

const cookies = req => Object.fromEntries(
  (req.headers.cookie || '').split(';').map(c => c.trim().split(/=(.*)/s).slice(0, 2)).filter(c => c[0]));

exports.sidDe = req => cookies(req).sid;

// Todo lo que va después exige sesión iniciada
exports.requiereSesion = (req, res, next) => {
  const s = authService.obtenerSesion(cookies(req).sid);
  if (!s) return req.path.startsWith('/api')
    ? res.status(401).json({ error: 'Sesión vencida. Vuelve a iniciar sesión.' })
    : res.redirect('/login');
  req.sesion = s;
  next();
};

// Para uso futuro: restringir por rol, ej. router.post('/anular', permitirRoles('ADMIN'), ...)
exports.permitirRoles = (...roles) => (req, res, next) =>
  roles.includes(req.sesion.rol) ? next() : res.status(403).json({ error: 'No tienes permiso para esta acción' });
