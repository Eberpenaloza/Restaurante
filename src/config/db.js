// Pool de conexiones MySQL y utilidades de acceso
const mysql = require('mysql2/promise');
const { db } = require('./index');

const pool = mysql.createPool({
  ...db,
  decimalNumbers: true,
  allowPublicKeyRetrieval: ['localhost', '127.0.0.1'].includes(db.host),
  waitForConnections: true,
  connectionLimit: 5
});

// Consulta simple: devuelve solo las filas
const q = async (sql, params) => (await pool.query(sql, params))[0];

// Ejecuta fn(conexion) dentro de una transacción (commit si todo sale bien, rollback si falla)
const transaccion = async fn => {
  const c = await pool.getConnection();
  try {
    await c.beginTransaction();
    const r = await fn(c);
    await c.commit();
    return r;
  } catch (e) {
    await c.rollback();
    throw e;
  } finally {
    c.release();
  }
};

module.exports = { pool, q, transaccion };
