const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('../db');
const axios = require('axios');

const IP_SIMULADA = '192.168.0.174'; // Nodo 1 (Sucursal Secundaria)

router.post('/reportar-entrega', async (req, res) => {
  const { id_paquete, estado, foto_url, firma_cliente, observaciones } = req.body;
  const fecha = new Date();

  try {
    const pool = await poolPromise;

    // Insertar en tabla Entregas local
    await pool.request()
      .input('id_paquete', sql.Int, id_paquete)
      .input('estado', sql.VarChar, estado)
      .input('foto_url', sql.VarChar, foto_url)
      .input('firma_cliente', sql.Text, firma_cliente)
      .input('fecha', sql.DateTime, fecha)
      .input('observaciones', sql.Text, observaciones)
      .query(`
        INSERT INTO Entregas (PaqueteId, EstadoEntrega, FotoUrl, FirmaCliente, FechaEntrega, Observaciones)
        VALUES (@id_paquete, @estado, @foto_url, @firma_cliente, @fecha, @observaciones)
      `);

    // Actualizar estado del paquete localmente
    await pool.request()
      .input('id_paquete', sql.Int, id_paquete)
      .query(`UPDATE Paquetes SET Estado = 'entregado' WHERE Id = @id_paquete`);

    // Obtener el código QR del paquete para sincronizarlo
    const result = await pool.request()
      .input('id_paquete', sql.Int, id_paquete)
      .query('SELECT Codigo FROM Paquetes WHERE Id = @id_paquete');

    const codigo = result.recordset[0]?.Codigo;

    // Sincronizar entrega con nodo central
    await axios.post('http://localhost:4005/sync-entrega', {
      id_paquete,
      estado,
      foto_url,
      firma_cliente,
      fecha_entrega: fecha,
      observaciones,
      codigo
    }, {
      headers: { 'x-simulated-ip': IP_SIMULADA }
    });

    res.status(200).json({ mensaje: '✅ Entrega registrada y sincronizada' });

  } catch (err) {
    console.error('❌ Error al registrar entrega:', err);
    res.status(500).json({ error: '❌ Error al registrar entrega', detalles: err });
  }
});

module.exports = router;
