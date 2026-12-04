const pagoRepo = require('../../datos/repositorios/pagoRepo');
const mesaRepo = require('../../datos/repositorios/mesaRepo');
const comprobanteRepo = require('../../datos/repositorios/comprobanteRepo');
const { ErrorNegocio } = require('../errores');

exports.registrar = async b => {
  if (!['EFECTIVO', 'TARJETA'].includes(b.medio)) throw new ErrorNegocio('Medio de pago inválido');
  const usd = b.moneda === 'USD';
  await pagoRepo.registrar({
    idComprobante: b.id_comprobante, medio: b.medio, moneda: usd ? 'USD' : 'PEN', monto: b.monto,
    tipoCambio: usd ? b.tipo_cambio : 1, marca: b.marca || null, propina: b.propina || 0
  });
  await mesaRepo.liberarSiPagado(b.id_comprobante);
};

exports.listarComprobantes = () => comprobanteRepo.ultimos();
