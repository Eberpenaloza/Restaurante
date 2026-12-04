const { transaccion } = require('../../config/db');
const ventaRepo = require('../../datos/repositorios/ventaRepo');
const catalogoRepo = require('../../datos/repositorios/catalogoRepo');
const mesaRepo = require('../../datos/repositorios/mesaRepo');
const { ErrorNegocio } = require('../errores');

const r2 = n => Math.round(n * 100) / 100;
const IGV = 1.18;

// Venta: pedido + comprobante en una sola transacción. Los precios salen de la BD, no del navegador.
exports.emitir = async ({ id_mesa, id_mozo, id_cliente, tipo, items }) => {
  if (!id_mesa || !id_mozo || !['BOLETA', 'FACTURA'].includes(tipo) || !Array.isArray(items) || !items.length)
    throw new ErrorNegocio('Datos incompletos');

  return transaccion(async c => {
    const turno = await ventaRepo.turnoAbierto(c);
    if (!turno) throw new ErrorNegocio('No hay un turno de caja abierto');

    const arts = await catalogoRepo.preciosDe(c, items.map(i => +i.id_articulo));
    const precio = Object.fromEntries(arts.map(a => [a.id_articulo, a.precio_venta]));

    let total = 0;
    const lineas = items.map(i => {
      const p = precio[+i.id_articulo];
      if (p === undefined || !(+i.cantidad > 0)) throw new ErrorNegocio('Artículo o cantidad inválidos');
      total += p * i.cantidad;
      return [+i.id_articulo, +i.cantidad, p];
    });
    total = r2(total);
    const subtotal = r2(total / IGV), igv = r2(total - subtotal);

    if (tipo === 'FACTURA' && !(await catalogoRepo.clienteConRuc(c, id_cliente)))
      throw new ErrorNegocio('La factura requiere un cliente con RUC');

    const idPedido = await ventaRepo.crearPedido(c, id_mesa, id_mozo);
    await ventaRepo.crearDetallePedido(c, idPedido, lineas);

    const serie = tipo === 'BOLETA' ? 'B001' : 'F001';
    const numero = await ventaRepo.siguienteNumero(c, tipo, serie);
    const idComprobante = await ventaRepo.crearComprobante(c, {
      tipo, serie, numero, idCliente: id_cliente, idMesa: id_mesa, idMozo: id_mozo,
      idTurno: turno.id_turno, idPedido, subtotal, igv, total
    });
    await ventaRepo.crearDetalleComprobante(c, idComprobante, lineas);
    await mesaRepo.marcarOcupada(c, id_mesa);

    return { id_comprobante: idComprobante, serie, numero, total };
  });
};
