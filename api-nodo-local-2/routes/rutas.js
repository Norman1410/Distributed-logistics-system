const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('../db');

// Asignar una ruta a un paquete
router.post('/asignar', async (req, res) => {
  const { paqueteId, mensajero, vehiculo, ruta } = req.body;

  try {
    const pool = await poolPromise;

    await pool.request()
      .input('paqueteId', sql.Int, paqueteId)
      .input('mensajero', sql.VarChar, mensajero)
      .input('vehiculo', sql.VarChar, vehiculo)
      .input('ruta', sql.Text, ruta)
      .query(`
        INSERT INTO Rutas (PaqueteId, Mensajero, Vehiculo, RutaDescripcion)
        VALUES (@paqueteId, @mensajero, @vehiculo, @ruta)
      `);

    res.status(201).send('✅ Ruta asignada correctamente');
  } catch (err) {
    console.error('❌ Error asignando ruta:', err);
    res.status(500).send('❌ Error: ' + err.message);
  }
});

module.exports = router;
