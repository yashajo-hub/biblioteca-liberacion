const express = require('express');
const { leerDB, guardarDB } = require('../utils/dbJson');
const { verificarToken, soloAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', verificarToken, (req, res) => {
  const db = leerDB();
  res.json({ ok: true, libros: db.libros });
});

router.post('/', verificarToken, soloAdmin, (req, res) => {
  const { titulo, autor, categoria, disponible } = req.body;
  if (!titulo || !autor || !categoria) {
    return res.status(400).json({ ok: false, mensaje: 'Titulo, autor y categoria son obligatorios' });
  }

  const db = leerDB();
  const nuevoId = db.libros.length > 0 ? Math.max(...db.libros.map((l) => l.id)) + 1 : 1;

  const nuevoLibro = {
    id: nuevoId,
    titulo: titulo.trim(),
    autor: autor.trim(),
    categoria: categoria.trim(),
    disponible: disponible !== undefined ? Boolean(disponible) : true
  };

  db.libros.push(nuevoLibro);
  guardarDB(db);

  res.status(201).json({ ok: true, libro: nuevoLibro });
});

router.put('/:id', verificarToken, soloAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { titulo, autor, categoria, disponible } = req.body;

  const db = leerDB();
  const index = db.libros.findIndex((l) => l.id === id);

  if (index === -1) {
    return res.status(404).json({ ok: false, mensaje: 'Libro no encontrado' });
  }

  db.libros[index] = {
    ...db.libros[index],
    titulo: titulo !== undefined ? titulo.trim() : db.libros[index].titulo,
    autor: autor !== undefined ? autor.trim() : db.libros[index].autor,
    categoria: categoria !== undefined ? categoria.trim() : db.libros[index].categoria,
    disponible: disponible !== undefined ? Boolean(disponible) : db.libros[index].disponible
  };

  guardarDB(db);
  res.json({ ok: true, libro: db.libros[index] });
});

router.delete('/:id', verificarToken, soloAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = leerDB();
  const existe = db.libros.some((l) => l.id === id);

  if (!existe) {
    return res.status(404).json({ ok: false, mensaje: 'Libro no encontrado' });
  }

  db.libros = db.libros.filter((l) => l.id !== id);
  guardarDB(db);

  res.json({ ok: true, mensaje: 'Libro eliminado correctamente' });
});

module.exports = router;
