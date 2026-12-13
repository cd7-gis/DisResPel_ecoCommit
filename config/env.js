require('dotenv').config();

function required(name) {
  const value = process.env[name];
  if (value === undefined || value === '') {
    throw new Error(`Falta la variable de entorno obligatoria: ${name}`);
  }
  return value;
}

function defined(name) {
  const value = process.env[name];
  if (value === undefined) {
    throw new Error(`Falta la variable de entorno obligatoria: ${name}`);
  }
  return value;
}

function db() {
  return {
    host: required('DB_HOST'),
    port: Number(required('DB_PORT')),
    user: required('DB_USER'),
    password: defined('DB_PASSWORD'),
    database: required('DB_NAME')
  };
}

function server() {
  return { port: required('PORT') };
}

function auth() {
  return { jwtSecret: required('JWT_SECRET'), jwtExpiresIn: '7d' };
}

module.exports = { db, server, auth };
