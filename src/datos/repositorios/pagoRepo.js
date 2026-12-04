const { q } = require('../../config/db');

// Usa el procedimiento almacenado (valida el saldo dentro de una transacción en MySQL)
exports.registrar = p =>
  q('CALL sp_registrar_pago(?,?,?,?,?,?,?)', [p.idComprobante, p.medio, p.moneda, p.monto, p.tipoCambio, p.marca, p.propina]);
