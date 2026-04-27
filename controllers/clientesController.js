const clientesModel = require('../models/clientesModel');
const { buildFormData, isMissing } = require('./helpers');

const emptyCliente = {
  nombre: '',
  empresa: '',
  telefono: '',
  correo: '',
  direccion: '',
};

async function index(req, res, next) {
  try {
    const clientes = await clientesModel.findAll();
    res.render('clientes/index', {
      pageTitle: 'Clientes',
      clientes,
    });
  } catch (error) {
    next(error);
  }
}

function renderCreate(res, overrides = {}) {
  res.render('clientes/create', {
    pageTitle: 'Nuevo cliente',
    cliente: emptyCliente,
    errorMessage: null,
    ...overrides,
  });
}

async function createForm(req, res) {
  renderCreate(res);
}

async function create(req, res, next) {
  const cliente = buildFormData(req.body, Object.keys(emptyCliente));

  if (isMissing(cliente.nombre) || isMissing(cliente.correo)) {
    return renderCreate(res, {
      cliente,
      errorMessage: 'Nombre y correo son obligatorios.',
    });
  }

  try {
    await clientesModel.create(cliente);
    res.redirect('/clientes');
  } catch (error) {
    res.status(400);
    renderCreate(res, {
      cliente,
      errorMessage:
        'No se pudo guardar el cliente. Verifica que el correo no esté duplicado.',
    });
  }
}

function renderEdit(res, cliente, overrides = {}) {
  res.render('clientes/edit', {
    pageTitle: 'Editar cliente',
    cliente,
    errorMessage: null,
    ...overrides,
  });
}

async function editForm(req, res, next) {
  try {
    const cliente = await clientesModel.findById(req.params.id);
    if (!cliente) {
      return res.status(404).render('error/404', {
        pageTitle: 'Cliente no encontrado',
      });
    }
    renderEdit(res, cliente);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  const cliente = buildFormData(req.body, Object.keys(emptyCliente));
  cliente.id_cliente = req.params.id;

  if (isMissing(cliente.nombre) || isMissing(cliente.correo)) {
    res.status(400);
    return renderEdit(res, cliente, {
      errorMessage: 'Nombre y correo son obligatorios.',
    });
  }

  try {
    await clientesModel.update(req.params.id, cliente);
    res.redirect('/clientes');
  } catch (error) {
    res.status(400);
    renderEdit(res, cliente, {
      errorMessage:
        'No se pudo actualizar el cliente. Verifica los datos ingresados.',
    });
  }
}

async function remove(req, res, next) {
  try {
    await clientesModel.delete(req.params.id);
    res.redirect('/clientes');
  } catch (error) {
    next(error);
  }
}

module.exports = { index, createForm, create, editForm, update, remove };
