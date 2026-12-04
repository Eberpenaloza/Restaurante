// Error de regla de negocio con código HTTP asociado
class ErrorNegocio extends Error {
  constructor(mensaje, status = 400) { super(mensaje); this.status = status; }
}
module.exports = { ErrorNegocio };
