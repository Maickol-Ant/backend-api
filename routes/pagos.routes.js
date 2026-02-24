const express = require('express');
const db = require('../db');
const router = express.Router();

router.post('/', (req, res) => {
  const { id_usuario, id_suscripcion, proveedor, proveedor_pago_id, monto } = req.body;

  const sql = `
    INSERT INTO pagos
    (id_usuario, id_suscripcion, proveedor, proveedor_pago_id, monto, estado)
    VALUES (?, ?, ?, ?, ?, 'exitoso')
  `;

  db.query(
    sql,
    [id_usuario, id_suscripcion, proveedor, proveedor_pago_id, monto],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ mensaje: 'Pago registrado' });
    }
  );
});

module.exports = router;