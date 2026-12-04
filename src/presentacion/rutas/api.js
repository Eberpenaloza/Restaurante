const router = require('express').Router();
const { wrap } = require('../middlewares/errores');
const auth = require('../controladores/authControlador');
const mesas = require('../controladores/mesasControlador');
const ventas = require('../controladores/ventasControlador');
const pagos = require('../controladores/pagosControlador');
const reportes = require('../controladores/reportesControlador');

router.get('/me', auth.me);
router.get('/mesas', wrap(mesas.listar));
router.get('/catalogo', wrap(mesas.catalogo));
router.post('/ventas', wrap(ventas.emitir));
router.post('/pagos', wrap(pagos.registrar));
router.get('/comprobantes', wrap(pagos.comprobantes));
router.get('/reportes/:v', wrap(reportes.obtener));

module.exports = router;
