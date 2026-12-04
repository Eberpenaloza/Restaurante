const path = require('path');
const fs = require('fs');
const { PUBLIC, SESION_MS } = require('../../config');
const authService = require('../../negocio/servicios/authService');
const { sidDe } = require('../middlewares/auth');
const BARRA = require('../vistas/barra');

const cookieSid = (valor, maxAge) => `sid=${valor}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}`;

exports.paginaLogin = (req, res) =>
  authService.obtenerSesion(sidDe(req)) ? res.redirect('/') : res.sendFile(path.join(PUBLIC, 'login.html'));

exports.login = async (req, res) => {
  const { usuario, clave } = req.body || {};
  const sid = await authService.iniciarSesion(usuario, clave, req.socket.remoteAddress);
  res.set('Set-Cookie', cookieSid(sid, SESION_MS / 1000)).json({ ok: true });
};

exports.logout = (req, res) => {
  authService.cerrarSesion(sidDe(req));
  res.set('Set-Cookie', cookieSid('', 0)).json({ ok: true });
};

exports.me = (req, res) => {
  const { usuario, nombre, rol } = req.sesion;
  res.json({ usuario, nombre, rol });
};

// Página principal con la barra de usuario inyectada
exports.paginaPrincipal = (req, res, next) =>
  fs.readFile(path.join(PUBLIC, 'index.html'), 'utf8', (e, html) => {
    if (e) return next();
    res.type('html').send(html.includes('</body>') ? html.replace('</body>', BARRA + '</body>') : html + BARRA);
  });
