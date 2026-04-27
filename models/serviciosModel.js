const db = require('../config/db');

async function findAll() {
  const [rows] = await db.query(
    'SELECT * FROM servicios ORDER BY id_servicio DESC'
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT * FROM servicios WHERE id_servicio = ?',
    [id]
  );
  return rows[0];
}

async function create(servicio) {
  const { nombre_servicio, descripcion, precio_base } = servicio;
  const [result] = await db.query(
    `INSERT INTO servicios (nombre_servicio, descripcion, precio_base)
     VALUES (?, ?, ?)`,
    [nombre_servicio, descripcion || null, precio_base]
  );
  return result;
}

async function update(id, servicio) {
  const { nombre_servicio, descripcion, precio_base } = servicio;
  const [result] = await db.query(
    `UPDATE servicios
     SET nombre_servicio = ?, descripcion = ?, precio_base = ?
     WHERE id_servicio = ?`,
    [nombre_servicio, descripcion || null, precio_base, id]
  );
  return result;
}

async function remove(id) {
  const [result] = await db.query(
    'DELETE FROM servicios WHERE id_servicio = ?',
    [id]
  );
  return result;
}

module.exports = { findAll, findById, create, update, delete: remove };
