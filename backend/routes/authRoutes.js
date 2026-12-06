const express = require('express');
const jwt = require('jsonwebtoken');
const { leerDB } = require('../utils/dbJson');
const { JWT_SECRET } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', (req, res) => {
  return res.status(501).json({
    ok: false,
    mensaje: 'Ruta no implementada'
  });
});

module.exports = router;
