const { q } = require('../../config/db');

exports.articulosVendibles = () =>
  q("SELECT id_articulo,descripcion,precio_venta FROM articulo WHERE tipo<>'INSUMO' ORDER BY descripcion");
exports.mozosActivos = () => q('SELECT id_mozo,nombre FROM mozo WHERE activo=1');
exports.clientes = () => q('SELECT id_cliente,razon_social,tipo_doc FROM cliente');

// Precios oficiales desde la BD (dentro de una transacción)
exports.preciosDe = async (c, ids) =>
  (await c.query("SELECT id_articulo,precio_venta FROM articulo WHERE tipo<>'INSUMO' AND id_articulo IN (?)", [ids]))[0];

exports.clienteConRuc = async (c, idCliente) =>
  (await c.query("SELECT 1 FROM cliente WHERE id_cliente=? AND tipo_doc='RUC'", [idCliente || 0]))[0].length > 0;
