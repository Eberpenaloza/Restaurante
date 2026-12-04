// Almacén de sesiones EN MEMORIA (se pierden al reiniciar el servidor)
const sesiones = new Map();

exports.guardar = (sid, datos) => sesiones.set(sid, datos);
exports.obtener = sid => sesiones.get(sid);
exports.eliminar = sid => sesiones.delete(sid);
exports.limpiarVencidas = () => { for (const [k, s] of sesiones) if (s.exp < Date.now()) sesiones.delete(k); };
