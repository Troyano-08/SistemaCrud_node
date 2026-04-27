const proyectosModel = require('../models/proyectosModel');
const clientesModel = require('../models/clientesModel');
const serviciosModel = require('../models/serviciosModel');
const usuariosModel = require('../models/usuariosModel');
const { buildFormData, isMissing } = require('./helpers');

const emptyProyecto = {
  nombre_proyecto: '',
  descripcion: '',
  fecha_inicio: '',
  fecha_entrega: '',
  estado: '',
  id_cliente: '',
  id_servicio: '',
  id_usuario: '',
};

async function getDependencies() {
  const [clientes, servicios, usuarios] = await Promise.all([
    clientesModel.findAll(),
    serviciosModel.findAll(),
    usuariosModel.findAll(),
  ]);

  return { clientes, servicios, usuarios };
}

async function index(req, res, next) {
  try {
    const proyectos = await proyectosModel.findAll();
    res.render('proyectos/index', {
      pageTitle: 'Proyectos',
      proyectos,
    });
  } catch (error) {
    next(error);
  }
}

async function renderCreate(res, overrides = {}) {
  const dependencies = await getDependencies();
  res.render('proyectos/create', {
    pageTitle: 'Nuevo proyecto',
    proyecto: emptyProyecto,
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

function isInvalidProyecto(proyecto) {
  return (
    isMissing(proyecto.nombre_proyecto) ||
    isMissing(proyecto.estado) ||
    isMissing(proyecto.id_cliente) ||
    isMissing(proyecto.id_servicio) ||
    isMissing(proyecto.id_usuario)
  );
}

async function create(req, res, next) {
  const proyecto = buildFormData(req.body, Object.keys(emptyProyecto));

  if (isInvalidProyecto(proyecto)) {
    res.status(400);
    try {
      await renderCreate(res, {
        proyecto,
        errorMessage:
          'Nombre, estado, cliente, servicio y usuario responsable son obligatorios.',
      });
    } catch (error) {
      next(error);
    }
    return;
  }

  try {
    await proyectosModel.create(proyecto);
    res.redirect('/proyectos');
  } catch (error) {
    res.status(400);
    try {
      await renderCreate(res, {
        proyecto,
        errorMessage: 'No se pudo guardar el proyecto.',
      });
    } catch (renderError) {
      next(renderError);
    }
  }
}

async function renderEdit(res, proyecto, overrides = {}) {
  const dependencies = await getDependencies();
  res.render('proyectos/edit', {
    pageTitle: 'Editar proyecto',
    proyecto,
    errorMessage: null,
    ...dependencies,
    ...overrides,
  });
}

async function editForm(req, res, next) {
  try {
    const proyecto = await proyectosModel.findById(req.params.id);
    if (!proyecto) {
      return res.status(404).render('error/404', {
        pageTitle: 'Proyecto no encontrado',
      });
    }
    await renderEdit(res, proyecto);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  const proyecto = buildFormData(req.body, Object.keys(emptyProyecto));
  proyecto.id_proyecto = req.params.id;

  if (isInvalidProyecto(proyecto)) {
    res.status(400);
    try {
      await renderEdit(res, proyecto, {
        errorMessage:
          'Nombre, estado, cliente, servicio y usuario responsable son obligatorios.',
      });
    } catch (error) {
      next(error);
    }
    return;
  }

  try {
    await proyectosModel.update(req.params.id, proyecto);
    res.redirect('/proyectos');
  } catch (error) {
    res.status(400);
    try {
      await renderEdit(res, proyecto, {
        errorMessage: 'No se pudo actualizar el proyecto.',
      });
    } catch (renderError) {
      next(renderError);
    }
  }
}

async function remove(req, res, next) {
  try {
    await proyectosModel.delete(req.params.id);
    res.redirect('/proyectos');
  } catch (error) {
    next(error);
  }
}

module.exports = { index, createForm, create, editForm, update, remove };
