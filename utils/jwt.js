const jwt = require('jsonwebtoken');
const config = require('../config/env');

function signToken(payload) {
  const { jwtSecret, jwtExpiresIn } = config.auth();
  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
}

function verifyToken(token) {
  return jwt.verify(token, config.auth().jwtSecret);
}

module.exports = { signToken, verifyToken };
