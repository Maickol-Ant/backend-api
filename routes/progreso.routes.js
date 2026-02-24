const express = require('express');
const db = require('../db');
const router = express.Router();

router.post('/completar', (req, res) => {
  const { id_usuario, id_leccion } = req.body;

  const sql = `
    INSERT INTO progreso_usuario (id_usuario, id_leccion, fecha_completado, estado)
    VALUES (?, ?, NOW(), 'completado')
  `;

  db.query(sql, [id_usuario, id_leccion], err => {
    if (err) return res.status(500).json(err);
    res.json({ mensaje: 'Lección completada' });
  });
});

module.exports = router;