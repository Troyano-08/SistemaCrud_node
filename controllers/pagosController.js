const pagosModel = require('../models/pagosModel');
const proyectosModel = require('../models/proyectosModel');
const { buildFormData, isMissing } = require('./helpers');

const emptyPago = {
  id_proyecto: '',
  fecha_pago: '',
  monto: '',
  metodo_pago: '',
  estado_pago: '',
};

async function getDependencies() {
  const proyectos = await proyectosModel.findAll();
  return { proyectos };
}

async function index(req, res, next) {
  try {
    const pagos = await pagosModel.findAll();
    res.render('pagos/index', {
      pageTitle: 'Pagos',
      pagos,
    });
  } catch (error) {
    next(error);
  }
}

async function renderCreate(res, overrides = {}) {
  const dependencies = await getDependencies();
  res.render('pagos/create', {
    pageTitle: 'Nuevo pago',
    pago: emptyPago,
    errorMessage: null,
    ...dependencies,
    ...overrides,
  });
}

async function createForm(req, res, next) {
  try {
    await renderCreate(res);
  } catch (error) {
    next(error);
  }
}

function isInvalidPago(pago) {
  return (
    isMissing(pago.id_proyecto) ||
    isMissing(pago.fecha_pago) ||
    isMissing(pago.monto) ||
    isMissing(pago.metodo_pago) ||
    isMissing(pago.estado_pago)
  );
}

async function create(req, res, next) {
  const pago = buildFormData(req.body, Object.keys(emptyPago));

  if (isInvalidPago(pago)) {
    res.status(400);
    try {
      await renderCreate(res, {
        pago,
        errorMessage:
          'Proyecto, fecha de pago, monto, método de pago y estado son obligatorios.',
      });
    } catch (error) {
      next(error);
    }
    return;
  }

  try {
    await pagosModel.create(pago);
    res.redirect('/pagos');
  } catch (error) {
    res.status(400);
    try {
      await renderCreate(res, {
        pago,
        errorMessage: 'No se pudo guardar el pago.',
      });
    } catch (renderError) {
      next(renderError);
    }
  }
}

async function renderEdit(res, pago, overrides = {}) {
  const dependencies = await getDependencies();
  res.render('pagos/edit', {
    pageTitle: 'Editar pago',
    pago,
    errorMessage: null,
    ...dependencies,
    ...overrides,
  });
}

async function editForm(req, res, next) {
  try {
    const pago = await pagosModel.findById(req.params.id);
    if (!pago) {
      return res.status(404).render('error/404', {
        pageTitle: 'Pago no encontrado',
      });
    }
    await renderEdit(res, pago);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  const pago = buildFormData(req.body, Object.keys(emptyPago));
  pago.id_pago = req.params.id;

  if (isInvalidPago(pago)) {
    res.status(400);
    try {
      await renderEdit(res, pago, {
        errorMessage:
          'Proyecto, fecha de pago, monto, método de pago y estado son obligatorios.',
      });
    } catch (error) {
      next(error);
    }
    return;
  }

  try {
    await pagosModel.update(req.params.id, pago);
    res.redirect('/pagos');
  } catch (error) {
    res.status(400);
    try {
      await renderEdit(res, pago, {
        errorMessage: 'No se pudo actualizar el pago.',
      });
    } catch (renderError) {
      next(renderError);
    }
  }
}

async function remove(req, res, next) {
  try {
    await pagosModel.delete(req.params.id);
    res.redirect('/pagos');
  } catch (error) {
    next(error);
  }
}

module.exports = { index, createForm, create, editForm, update, remove };
