const { q } = require('../../config/db');

exports.listar = () =>
  q('SELECT m.id_mesa,m.numero,m.sillas,m.estado,a.nombre AS ambiente FROM mesa m JOIN ambiente a USING(id_ambiente) ORDER BY m.numero');

exports.marcarOcupada = (c, idMesa) => c.query("UPDATE mesa SET estado='OCUPADA' WHERE id_mesa=?", [idMesa]);

// Libera la mesa cuando el comprobante ya quedó EMITIDO (pagado por completo)
exports.liberarSiPagado = idComprobante =>
  q("UPDATE mesa m JOIN comprobante c ON c.id_mesa=m.id_mesa SET m.estado='LIBRE' WHERE c.id_comprobante=? AND c.estado='EMITIDO' AND m.estado='OCUPADA'", [idComprobante]);
