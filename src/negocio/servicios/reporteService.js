const reporteRepo = require('../../datos/repositorios/reporteRepo');
const { ErrorNegocio } = require('../errores');

const VISTAS = ['v_saldo_comprobante', 'v_stock_bajo', 'v_kardex', 'v_ventas_producto', 'v_ventas_forma_pago', 'v_cierre_turno', 'v_mesas_disponibles', 'v_ventas_dia'];

exports.obtener = vista => {
  if (!VISTAS.includes(vista)) throw new ErrorNegocio('Reporte no existe');
  return reporteRepo.ejecutarVista(vista);
};
