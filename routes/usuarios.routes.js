const express = require('express');
const db = require('../db');
const router = express.Router();

// Registro
router.post('/register', (req, res) => {
  const { nombre, correo, password_hash } = req.body;

  const sql = `
    INSERT INTO usuarios (nombre, correo_electronico, password_hash, id_rol)
    VALUES (?, ?, ?, 1)
  `;

  db.query(sql, [nombre, correo, password_hash], err => {
    if (err) return res.status(500).json(err);
    res.json({ mensaje: 'Usuario registrado' });
  });
});

// Login
router.post('/login', (req, res) => {
  const { correo } = req.body;

  const sql = `
    SELECT id_usuario, nombre, correo_electronico
    FROM usuarios
    WHERE correo_electronico = ?
  `;

  db.query(sql, [correo], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

module.exports = router;