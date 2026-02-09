const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const supabase = require('./supabase');

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rutas base
app.get('/', (req, res) => {
  res.send('API Logística funcionando ✅');
});

app.get('/api/validar-ip', async (req, res) => {
  const ipCliente = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const ip = ipCliente.replace('::ffff:', '');

  // Imprimir IP recibida
  console.log('📡 IP recibida desde frontend:', ip);

  // Si está en localhost, forzar IP manual (para pruebas locales)
  const ipParaComparar = (ip === '127.0.0.1' || ip === '::1') ? '192.168.0.174' : ip;

  const { data, error } = await supabase
    .from('nodos_locales')
    .select('*')
    .eq('ip', ipParaComparar)
    .eq('activo', true);

  if (error) {
    console.error('Error consultando Supabase:', error);
    return res.status(500).json({ autorizado: false, error: 'Error interno' });
  }

  if (data.length > 0) {
    return res.json({ autorizado: true });
  } else {
    return res.status(403).json({ autorizado: false, error: 'IP no autorizada' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});
