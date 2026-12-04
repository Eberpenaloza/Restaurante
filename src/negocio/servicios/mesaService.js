const mesaRepo = require('../../datos/repositorios/mesaRepo');
const catalogoRepo = require('../../datos/repositorios/catalogoRepo');

exports.listarMesas = () => mesaRepo.listar();

exports.catalogo = async () => ({
  articulos: await catalogoRepo.articulosVendibles(),
  mozos: await catalogoRepo.mozosActivos(),
  clientes: await catalogoRepo.clientes()
});
