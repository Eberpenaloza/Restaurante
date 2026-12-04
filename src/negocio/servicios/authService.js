const crypto = require('crypto');
const { SESION_MS } = require('../../config');
const usuarioRepo = require('../../datos/repositorios/usuarioRepo');
const sesionRepo = require('../../datos/repositorios/sesionRepo');
const { ErrorNegocio } = require('../errores');

// Contraseñas guardadas como "salt:hash" (scrypt)
const verificar = (clave, guardado) => {
  const [salt, hash] = String(guardado || 'x:x').split(':');
  const calc = crypto.scryptSync(String(clave), salt, 64), real = Buffer.from(hash || '', 'hex');
  return real.length === calc.length && crypto.timingSafeEqual(calc, real);
};

// Límite de intentos: 5 fallos por IP en 5 minutos
const fallos = new Map();
const bloqueado = ip => {
  const f = (fallos.get(ip) || []).filter(t => t > Date.now() - 5 * 60 * 1000);
  fallos.set(ip, f);
  return f.length >= 5;
};

exports.iniciarSesion = async (usuario, clave, ip) => {
  if (bloqueado(ip)) throw new ErrorNegocio('Demasiados intentos. Espera 5 minutos.', 429);
  const u = await usuarioRepo.buscarActivoPorUsuario(usuario);
  const ok = verificar(clave || '', u && u.clave_hash); // se verifica siempre, para no revelar si el usuario existe
  if (!u || !ok) {
    fallos.get(ip).push(Date.now());
    throw new ErrorNegocio('Usuario o contraseña incorrectos', 401);
  }
  fallos.delete(ip);
  const sid = crypto.randomBytes(32).toString('hex');
  sesionRepo.guardar(sid, { id: u.id_usuario, usuario: u.usuario, nombre: u.nombre, rol: u.rol, exp: Date.now() + SESION_MS });
  return sid;
};

exports.cerrarSesion = sid => sesionRepo.eliminar(sid);

// Devuelve la sesión vigente (y renueva su vencimiento) o null
exports.obtenerSesion = sid => {
  const s = sesionRepo.obtener(sid);
  if (!s) return null;
  if (s.exp < Date.now()) { sesionRepo.eliminar(sid); return null; }
  s.exp = Date.now() + SESION_MS;
  return s;
};

exports.limpiarVencidas = () => sesionRepo.limpiarVencidas();
