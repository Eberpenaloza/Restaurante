const { q } = require('../../config/db');

exports.buscarActivoPorUsuario = async usuario =>
  (await q('SELECT id_usuario,usuario,nombre,rol,clave_hash FROM usuario_app WHERE usuario=? AND activo=1', [String(usuario || '')]))[0];
