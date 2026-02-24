const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', (req, res) => {
  db.query('SELECT * FROM idiomas', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get('/:id/niveles', (req, res) => {
  const sql = `
    SELECT n.*
    FROM niveles n
    JOIN unidades u ON n.id_nivel = u.id_nivel
    WHERE u.id_idioma = ?
    GROUP BY n.id_nivel
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;