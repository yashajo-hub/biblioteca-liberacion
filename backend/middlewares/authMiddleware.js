const jwt = require('jsonwebtoken');

const JWT_SECRET = 'clave_secreta_biblioteca_2026';

function verificarToken(req, res, next) {
  return res.status(401).json({
    ok: false,
    mensaje: 'No autorizado'
  });
}

function soloAdmin(req, res, next) {
  return res.status(403).json({
    ok: false,
    mensaje: 'Acceso denegado'
  });
}

module.exports = { verificarToken, soloAdmin, JWT_SECRET };
