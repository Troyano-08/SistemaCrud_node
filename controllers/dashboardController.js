const clientesModel = require('../models/clientesModel');
const serviciosModel = require('../models/serviciosModel');
const proyectosModel = require('../models/proyectosModel');
const pagosModel = require('../models/pagosModel');
const usuariosModel = require('../models/usuariosModel');

async function getDashboardStats(req, res, next) {
  try {
    const [clientes, servicios, proyectos, pagos, usuarios] = await Promise.all([
      clientesModel.findAll(),
      serviciosModel.findAll(),
      proyectosModel.findAll(),
      pagosModel.findAll(),
      usuariosModel.findAll(),
    ]);

    const totalIngresos = pagos.reduce(
      (acc, pago) => acc + Number(pago.monto || 0),
      0
    );

    res.render('index', {
      pageTitle: 'Dashboard',
      stats: {
        clientes: clientes.length,
        servicios: servicios.length,
        proyectos: proyectos.length,
        pagos: pagos.length,
        usuarios: usuarios.length,
        ingresos: totalIngresos,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getDashboardStats };
