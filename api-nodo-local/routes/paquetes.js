const express = require('express');
const router = express.Router();
const axios = require('axios');
const { sql, poolPromise } = require('../db');

const NODO_CENTRAL_URL = 'http://localhost:4005';
const IP_SIMULADA = '192.168.0.174'; // Nodo 1 (Sucursal Secundaria)

router.post('/', async (req, res) => {
  const { cedula, destino, peso, descripcion } = req.body;

  try {
    const ipRes = await axios.get(`${NODO_CENTRAL_URL}/validar-ip`, {
      headers: { 'x-simulated-ip': IP_SIMULADA }
    });
    if (!ipRes.data.autorizado) {
      return res.status(403).send('IP no autorizada para registrar paquetes');
    }

    const clienteRes = await axios.get(`${NODO_CENTRAL_URL}/cliente/${cedula}`, {
      headers: { 'x-simulated-ip': IP_SIMULADA }
    });
    const cliente = clienteRes.data;

    const pool = await poolPromise;
    const codigo = 'PKG' + Math.floor(1000 + Math.random() * 9000);
    const fecha = new Date();
    const estado = 'En tránsito';

    await pool.request()
      .input('codigo', sql.VarChar, codigo)
      .input('fecha', sql.DateTime, fecha)
      .input('cedula', sql.VarChar, cedula)
      .input('destino', sql.VarChar, destino)
      .input('peso', sql.Decimal(5, 2), peso)
      .input('descripcion', sql.Text, descripcion)
      .input('estado', sql.VarChar, estado)
      .query(`
        INSERT INTO Paquetes (Codigo, FechaRegistro, Cedula_Cliente, Destino, Peso, Descripcion, Estado)
        VALUES (@codigo, @fecha, @cedula, @destino, @peso, @descripcion, @estado)
      `);

    // Sincronizar con nodo central
    await axios.post(`${NODO_CENTRAL_URL}/sincronizar-envio`, {
      codigo,
      cedula_cliente: cedula,
      estado
    }, {
      headers: { 'x-simulated-ip': IP_SIMULADA }
    });

    res.status(201).send('✅ Paquete registrado y sincronizado con nodo central');

  } catch (err) {
    console.error('❌ Error al registrar paquete:', err);
    res.status(500).send('❌ Error: ' + JSON.stringify(err));
  }
});

module.exports = router;
