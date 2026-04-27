const usuariosModel = require('../models/usuariosModel');
const { buildFormData, isMissing } = require('./helpers');

const emptyUsuario = {
  nombre: '',
  correo: '',
  password: '',
  rol: '',
};

async function index(req, res, next) {
  try {
    const usuarios = await usuariosModel.findAll();
    res.render('usuarios/index', {
      pageTitle: 'Usuarios',
      usuarios,
    });
  } catch (error) {
    next(error);
  }
}

function renderCreate(res, overrides = {}) {
  res.render('usuarios/create', {
    pageTitle: 'Nuevo usuario',
    usuario: emptyUsuario,
    errorMessage: null,
    ...overrides,
  });
}

async function createForm(req, res) {
  renderCreate(res);
}

async function create(req, res, next) {
  const usuario = buildFormData(req.body, Object.keys(emptyUsuario));

  if (
    isMissing(usuario.nombre) ||
    isMissing(usuario.correo) ||
    isMissing(usuario.password) ||
    isMissing(usuario.rol)
  ) {
    res.status(400);
    return renderCreate(res, {
      usuario,
      errorMessage: 'Nombre, correo, password y rol son obligatorios.',
    });
  }

  try {
    await usuariosModel.create(usuario);
    res.redirect('/usuarios');
  } catch (error) {
    res.status(400);
    renderCreate(res, {
      usuario,
      errorMessage:
        'No se pudo guardar el usuario. Verifica que el correo no esté duplicado.',
    });
  }
}

function renderEdit(res, usuario, overrides = {}) {
  res.render('usuarios/edit', {
    pageTitle: 'Editar usuario',
    usuario,
    errorMessage: null,
    ...overrides,
  });
}

async function editForm(req, res, next) {
  try {
    const usuario = await usuariosModel.findById(req.params.id);
    if (!usuario) {
      return res.status(404).render('error/404', {
        pageTitle: 'Usuario no encontrado',
      });
    }
    renderEdit(res, usuario);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  const usuario = buildFormData(req.body, Object.keys(emptyUsuario));
  usuario.id_usuario = req.params.id;

  if (
    isMissing(usuario.nombre) ||
    isMissing(usuario.correo) ||
    isMissing(usuario.password) ||
    isMissing(usuario.rol)
  ) {
    res.status(400);
    return renderEdit(res, usuario, {
      errorMessage: 'Nombre, correo, password y rol son obligatorios.',
    });
  }

  try {
    await usuariosModel.update(req.params.id, usuario);
    res.redirect('/usuarios');
  } catch (error) {
    res.status(400);
    renderEdit(res, usuario, {
      errorMessage: 'No se pudo actualizar el usuario.',
    });
  }
}

async function remove(req, res, next) {
  try {
    await usuariosModel.delete(req.params.id);
    res.redirect('/usuarios');
  } catch (error) {
    next(error);
  }
}

module.exports = { index, createForm, create, editForm, update, remove };
