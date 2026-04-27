const db = require('../config/db');

async function findAll() {
  const [rows] = await db.query(
    'SELECT * FROM usuarios ORDER BY id_usuario DESC'
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE id_usuario = ?',
    [id]
  );
  return rows[0];
}

async function create(usuario) {
  const { nombre, correo, password, rol } = usuario;
  const [result] = await db.query(
    `INSERT INTO usuarios (nombre, correo, password, rol)
     VALUES (?, ?, ?, ?)`,
    [nombre, correo, password, rol]
  );
  return result;
}

async function update(id, usuario) {
  const { nombre, correo, password, rol } = usuario;
  const [result] = await db.query(
    `UPDATE usuarios
     SET nombre = ?, correo = ?, password = ?, rol = ?
     WHERE id_usuario = ?`,
    [nombre, correo, password, rol, id]
  );
  return result;
}

async function remove(id) {
  const [result] = await db.query(
    'DELETE FROM usuarios WHERE id_usuario = ?',
    [id]
  );
  return result;
}

module.exports = { findAll, findById, create, update, delete: remove };
