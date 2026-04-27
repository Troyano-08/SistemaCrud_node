const serviciosModel = require('../models/serviciosModel');
const { buildFormData, isMissing } = require('./helpers');

const emptyServicio = {
  nombre_servicio: '',
  descripcion: '',
  precio_base: '',
};

async function index(req, res, next) {
  try {
    const servicios = await serviciosModel.findAll();
    res.render('servicios/index', {
      pageTitle: 'Servicios',
      servicios,
    });
  } catch (error) {
    next(error);
  }
}

function renderCreate(res, overrides = {}) {
  res.render('servicios/create', {
    pageTitle: 'Nuevo servicio',
    servicio: emptyServicio,
    errorMessage: null,
    ...overrides,
  });
}

async function createForm(req, res) {
  renderCreate(res);
}

async function create(req, res, next) {
  const servicio = buildFormData(req.body, Object.keys(emptyServicio));

  if (isMissing(servicio.nombre_servicio) || isMissing(servicio.precio_base)) {
    res.status(400);
    return renderCreate(res, {
      servicio,
      errorMessage: 'Nombre del servicio y precio base son obligatorios.',
    });
  }

  try {
    await serviciosModel.create(servicio);
    res.redirect('/servicios');
  } catch (error) {
    res.status(400);
    renderCreate(res, {
      servicio,
      errorMessage: 'No se pudo guardar el servicio.',
    });
  }
}

function renderEdit(res, servicio, overrides = {}) {
  res.render('servicios/edit', {
    pageTitle: 'Editar servicio',
    servicio,
    errorMessage: null,
    ...overrides,
  });
}

async function editForm(req, res, next) {
  try {
    const servicio = await serviciosModel.findById(req.params.id);
    if (!servicio) {
      return res.status(404).render('error/404', {
        pageTitle: 'Servicio no encontrado',
      });
    }
    renderEdit(res, servicio);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  const servicio = buildFormData(req.body, Object.keys(emptyServicio));
  servicio.id_servicio = req.params.id;

  if (isMissing(servicio.nombre_servicio) || isMissing(servicio.precio_base)) {
    res.status(400);
    return renderEdit(res, servicio, {
      errorMessage: 'Nombre del servicio y precio base son obligatorios.',
    });
  }

  try {
    await serviciosModel.update(req.params.id, servicio);
    res.redirect('/servicios');
  } catch (error) {
    res.status(400);
    renderEdit(res, servicio, {
      errorMessage: 'No se pudo actualizar el servicio.',
    });
  }
}

async function remove(req, res, next) {
  try {
    await serviciosModel.delete(req.params.id);
    res.redirect('/servicios');
  } catch (error) {
    next(error);
  }
}

module.exports = { index, createForm, create, editForm, update, remove };
