const db = require('../config/db');

async function findAll() {
  const [rows] = await db.query(
    `SELECT
      pa.*,
      pr.nombre_proyecto
     FROM pagos pa
     INNER JOIN proyectos pr ON pa.id_proyecto = pr.id_proyecto
     ORDER BY pa.id_pago DESC`
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT * FROM pagos WHERE id_pago = ?',
    [id]
  );
  return rows[0];
}

async function create(pago) {
  const { id_proyecto, fecha_pago, monto, metodo_pago, estado_pago } = pago;
  const [result] = await db.query(
    `INSERT INTO pagos (id_proyecto, fecha_pago, monto, metodo_pago, estado_pago)
     VALUES (?, ?, ?, ?, ?)`,
    [id_proyecto, fecha_pago, monto, metodo_pago, estado_pago]
  );
  return result;
}

async function update(id, pago) {
  const { id_proyecto, fecha_pago, monto, metodo_pago, estado_pago } = pago;
  const [result] = await db.query(
    `UPDATE pagos
     SET id_proyecto = ?, fecha_pago = ?, monto = ?, metodo_pago = ?, estado_pago = ?
     WHERE id_pago = ?`,
    [id_proyecto, fecha_pago, monto, metodo_pago, estado_pago, id]
  );
  return result;
}

async function remove(id) {
  const [result] = await db.query('DELETE FROM pagos WHERE id_pago = ?', [id]);
  return result;
}

module.exports = { findAll, findById, create, update, delete: remove };
