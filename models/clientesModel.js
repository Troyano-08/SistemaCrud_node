const db = require('../config/db');

async function findAll() {
  const [rows] = await db.query(
    'SELECT * FROM clientes ORDER BY id_cliente DESC'
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT * FROM clientes WHERE id_cliente = ?',
    [id]
  );
  return rows[0];
}

async function create(cliente) {
  const { nombre, empresa, telefono, correo, direccion } = cliente;
  const [result] = await db.query(
    `INSERT INTO clientes (nombre, empresa, telefono, correo, direccion)
     VALUES (?, ?, ?, ?, ?)`,
    [nombre, empresa || null, telefono || null, correo, direccion || null]
  );
  return result;
}

async function update(id, cliente) {
  const { nombre, empresa, telefono, correo, direccion } = cliente;
  const [result] = await db.query(
    `UPDATE clientes
     SET nombre = ?, empresa = ?, telefono = ?, correo = ?, direccion = ?
     WHERE id_cliente = ?`,
    [nombre, empresa || null, telefono || null, correo, direccion || null, id]
  );
  return result;
}

async function remove(id) {
  const [result] = await db.query(
    'DELETE FROM clientes WHERE id_cliente = ?',
    [id]
  );
  return result;
}

module.exports = { findAll, findById, create, update, delete: remove };
