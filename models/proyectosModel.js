const db = require('../config/db');

async function findAll() {
  const [rows] = await db.query(
    `SELECT
      p.*,
      c.nombre AS cliente_nombre,
      s.nombre_servicio,
      u.nombre AS usuario_nombre
     FROM proyectos p
     INNER JOIN clientes c ON p.id_cliente = c.id_cliente
     INNER JOIN servicios s ON p.id_servicio = s.id_servicio
     INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
     ORDER BY p.id_proyecto DESC`
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT * FROM proyectos WHERE id_proyecto = ?',
    [id]
  );
  return rows[0];
}

async function create(proyecto) {
  const {
    nombre_proyecto,
    descripcion,
    fecha_inicio,
    fecha_entrega,
    estado,
    id_cliente,
    id_servicio,
    id_usuario,
  } = proyecto;

  const [result] = await db.query(
    `INSERT INTO proyectos (
      nombre_proyecto, descripcion, fecha_inicio, fecha_entrega, estado,
      id_cliente, id_servicio, id_usuario
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      nombre_proyecto,
      descripcion || null,
      fecha_inicio || null,
      fecha_entrega || null,
      estado,
      id_cliente,
      id_servicio,
      id_usuario,
    ]
  );
  return result;
}

async function update(id, proyecto) {
  const {
    nombre_proyecto,
    descripcion,
    fecha_inicio,
    fecha_entrega,
    estado,
    id_cliente,
    id_servicio,
    id_usuario,
  } = proyecto;

  const [result] = await db.query(
    `UPDATE proyectos
     SET nombre_proyecto = ?, descripcion = ?, fecha_inicio = ?, fecha_entrega = ?,
         estado = ?, id_cliente = ?, id_servicio = ?, id_usuario = ?
     WHERE id_proyecto = ?`,
    [
      nombre_proyecto,
      descripcion || null,
      fecha_inicio || null,
      fecha_entrega || null,
      estado,
      id_cliente,
      id_servicio,
      id_usuario,
      id,
    ]
  );
  return result;
}

async function remove(id) {
  const [result] = await db.query(
    'DELETE FROM proyectos WHERE id_proyecto = ?',
    [id]
  );
  return result;
}

module.exports = { findAll, findById, create, update, delete: remove };
