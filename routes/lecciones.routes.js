const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/:id/ejercicios', (req, res) => {
  const sql = `
    SELECT e.*, a.url_audio
    FROM ejercicios e
    LEFT JOIN audio a ON e.id_audio = a.id_audio
    WHERE e.id_leccion = ?
    ORDER BY e.orden
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;