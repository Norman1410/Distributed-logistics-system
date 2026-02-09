const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

// Datos de Supabase
require('dotenv').config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error('Faltan SUPABASE_URL o SUPABASE_ANON_KEY en el .env');
}

const PORT = process.env.PORT || 4005;

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};

app.use(cors());
app.use(express.json());

console.log('🟡 Inicializando API Nodo Central...');

// 🧠 Nueva función para obtener IP real o simulada
function obtenerIP(req) {
  const ipOriginal = req.ip.replace('::ffff:', '');
  return (ipOriginal === '::1' || ipOriginal === '127.0.0.1')
    ? req.headers['x-simulated-ip'] || '192.168.0.174'
    : ipOriginal;
}

// Validar cliente
app.get('/cliente/:cedula', async (req, res) => {
  const { cedula } = req.params;
  try {
    const response = await axios.get(`${SUPABASE_URL}/rest/v1/clientes?cedula=eq.${cedula}`, { headers });
    if (response.data.length > 0) {
      res.json(response.data[0]);
    } else {
      res.status(404).send('Cliente no encontrado');
    }
  } catch (error) {
    res.status(500).send('Error al consultar cliente: ' + error.message);
  }
});

// Validar IP
app.get('/validar-ip', async (req, res) => {
  const ip = obtenerIP(req);
  console.log('📡 Validando IP:', ip);

  try {
    const response = await axios.get(`${SUPABASE_URL}/rest/v1/nodos_autorizados?ip=eq.${ip}`, { headers });
    if (response.data.length > 0) {
      res.json({ autorizado: true });
    } else {
      res.status(403).json({ autorizado: false, msg: 'IP no autorizada' });
    }
  } catch (error) {
    res.status(500).send('Error al validar IP: ' + error.message);
  }
});

// Recibir envío
app.post('/sincronizar-envio', async (req, res) => {
  const { codigo, cedula_cliente, estado } = req.body;
  const ip = obtenerIP(req);

  try {
    const body = [{
      codigo_qr: codigo,
      cliente_id: parseInt(cedula_cliente),
      estado,
      origen_ip: ip
    }];
    await axios.post(`${SUPABASE_URL}/rest/v1/envios`, body, { headers });
    res.status(201).send('✅ Paquete sincronizado con nodo central');
  } catch (error) {
    res.status(500).send('Error al sincronizar envío: ' + error.message);
  }
});

// Recibir entrega
app.post('/sync-entrega', async (req, res) => {
  const { id_paquete, estado, foto_url, firma_cliente, fecha_entrega, observaciones, codigo } = req.body;

  const body = [{
    paquete_id: id_paquete,
    estado_entrega: estado,
    foto_url,
    firma_cliente,
    fecha_entrega,
    observaciones
  }];

  try {
    await axios.post(`${SUPABASE_URL}/rest/v1/entregas`, body, { headers });

    const patchUrl = `${SUPABASE_URL}/rest/v1/envios?codigo_qr=ilike.${codigo}`;
    console.log('🔍 Intentando actualizar estado para:', codigo);

    const patchResponse = await axios.patch(
      patchUrl,
      {
        estado: 'entregado',
        ultima_actualizacion: new Date().toISOString()
      },
      { headers }
    );

    console.log(`✅ Estado actualizado en envíos para ${codigo}`, patchResponse.data);
    res.status(201).send('✅ Entrega registrada y estado actualizado en envíos');
  } catch (error) {
    console.error('❌ Error al sincronizar entrega o actualizar estado:', error.response?.data || error.message);
    res.status(500).send('Error al registrar entrega o actualizar estado');
  }
});

app.listen(PORT, () => {
  console.log(`🌐 API Nodo Central corriendo en http://localhost:${PORT}`);
});

// Manejo de errores
process.on('uncaughtException', (err) => {
  console.error('❌ Excepción no atrapada:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Rechazo no manejado en promesa:', reason);
});
