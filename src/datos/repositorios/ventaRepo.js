// Pedidos y comprobantes. Todas las funciones reciben la conexión "c" de la transacción.
exports.turnoAbierto = async c =>
  (await c.query("SELECT id_turno FROM turno WHERE estado='ABIERTO' ORDER BY id_turno DESC LIMIT 1"))[0][0];

exports.crearPedido = async (c, idMesa, idMozo) =>
  (await c.query("INSERT INTO pedido(id_mesa,id_mozo,estado) VALUES (?,?,'SERVIDO')", [idMesa, idMozo]))[0].insertId;

exports.crearDetallePedido = (c, idPedido, lineas) =>
  c.query('INSERT INTO pedido_detalle(id_pedido,id_articulo,cantidad,precio_unit,estado) VALUES ?',
    [lineas.map(l => [idPedido, ...l, 'ENTREGADO'])]);

exports.siguienteNumero = async (c, tipo, serie) =>
  (await c.query('SELECT IFNULL(MAX(numero),0)+1 AS n FROM comprobante WHERE tipo=? AND serie=? FOR UPDATE', [tipo, serie]))[0][0].n;

exports.crearComprobante = async (c, d) =>
  (await c.query("INSERT INTO comprobante(tipo,serie,numero,id_cliente,id_mesa,id_mozo,id_turno,id_pedido,subtotal,igv,total,estado) VALUES (?,?,?,?,?,?,?,?,?,?,?,'PENDIENTE')",
    [d.tipo, d.serie, d.numero, d.idCliente || null, d.idMesa, d.idMozo, d.idTurno, d.idPedido, d.subtotal, d.igv, d.total]))[0].insertId;

exports.crearDetalleComprobante = (c, idComprobante, lineas) =>
  c.query('INSERT INTO comprobante_detalle(id_comprobante,id_articulo,cantidad,precio_unit) VALUES ?',
    [lineas.map(l => [idComprobante, ...l])]);
