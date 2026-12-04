// Crea la tabla usuario_app (si no existe) y crea o actualiza un usuario.
// Uso:  node --env-file=.env crear-usuario.js
const mysql = require('mysql2/promise'), crypto = require('crypto'), readline = require('readline/promises');
(async () => {
  const rl = readline.createInterface({input: process.stdin, output: process.stdout});
  const usuario = (await rl.question('Usuario (ej. admin): ')).trim();
  const nombre = (await rl.question('Nombre completo: ')).trim();
  let rol = (await rl.question('Rol (ADMIN, CAJERO o MOZO) [ADMIN]: ')).trim().toUpperCase() || 'ADMIN';
  const clave = await rl.question('Contraseña (mínimo 6 caracteres): ');
  rl.close();
  if (!usuario || !nombre || clave.length < 6 || !['ADMIN', 'CAJERO', 'MOZO'].includes(rol)) { console.log('Datos inválidos. No se creó nada.'); process.exit(1); }
  const salt = crypto.randomBytes(16).toString('hex');
  const clave_hash = salt + ':' + crypto.scryptSync(clave, salt, 64).toString('hex');
  const db = await mysql.createConnection({host: process.env.DB_HOST || 'localhost', user: process.env.DB_USER || 'root', password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'restaurante', allowPublicKeyRetrieval: true});
  await db.query(`CREATE TABLE IF NOT EXISTS usuario_app (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY, usuario VARCHAR(40) NOT NULL UNIQUE, nombre VARCHAR(80) NOT NULL,
    clave_hash VARCHAR(200) NOT NULL, rol ENUM('ADMIN','CAJERO','MOZO') NOT NULL DEFAULT 'CAJERO', activo TINYINT(1) NOT NULL DEFAULT 1)`);
  await db.query('INSERT INTO usuario_app(usuario,nombre,clave_hash,rol) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), clave_hash=VALUES(clave_hash), rol=VALUES(rol), activo=1', [usuario, nombre, clave_hash, rol]);
  console.log(`Listo: usuario "${usuario}" (${rol}) guardado.`);
  await db.end();
})().catch(e => { console.error('Error:', e.sqlMessage || e.message); process.exit(1); });
