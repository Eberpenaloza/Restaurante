const { q } = require('../../config/db');

exports.ultimos = () => q('SELECT * FROM v_saldo_comprobante ORDER BY id_comprobante DESC LIMIT 50');
