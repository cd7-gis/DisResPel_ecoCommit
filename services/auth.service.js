const { query } = require('../db');
const { hashPassword, verifyPassword } = require('../utils/hash');
const { signToken } = require('../utils/jwt');
const { httpError } = require('../middleware/errors');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function limpiarEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function sesion(user) {
  return { token: signToken({ id: user.id, email: user.email }), user: { id: user.id, email: user.email } };
}

async function register(email, password) {
  const e = limpiarEmail(email);
  if (!EMAIL_RE.test(e) || e.length > 190) throw httpError(400, 'invalid_email');
  if (typeof password !== 'string' || password.length < 8 || password.length > 200) throw httpError(400, 'weak_password');
  const hash = await hashPassword(password);
  try {
    const r = await query('INSERT INTO usuarios (email, password_hash) VALUES (?, ?)', [e, hash]);
    return sesion({ id: r.insertId, email: e });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') throw httpError(409, 'email_taken');
    throw err;
  }
}

async function login(email, password) {
  const e = limpiarEmail(email);
  if (!e || typeof password !== 'string' || !password) throw httpError(401, 'invalid_credentials');
  const rows = await query('SELECT id, email, password_hash FROM usuarios WHERE email = ?', [e]);
  const user = rows[0];
  if (!user || !(await verifyPassword(password, user.password_hash))) throw httpError(401, 'invalid_credentials');
  return sesion(user);
}

async function me(id) {
  const rows = await query('SELECT id, email FROM usuarios WHERE id = ?', [id]);
  if (!rows[0]) throw httpError(401, 'invalid_token');
  return rows[0];
}

module.exports = { register, login, me };
