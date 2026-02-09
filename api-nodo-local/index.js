const express = require('express');
const cors = require('cors');
const os = require('os');
const paquetesRoutes = require('./routes/paquetes');
const entregasRoutes = require('./routes/entregas');
const rutasRoutes = require('./routes/rutas');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/paquetes', paquetesRoutes);
app.use('/entregas', entregasRoutes);
app.use('/rutas', rutasRoutes);


// 🧠 Función para detectar IP local real
function obtenerIPLocal() {
  const interfaces = os.networkInterfaces();
  for (const nombre in interfaces) {
    for (const net of interfaces[nombre]) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

// Iniciar servidor escuchando en TODAS las interfaces (incluyendo la IP local real)
app.listen(PORT, '0.0.0.0', () => {
  const ipLocal = obtenerIPLocal();
  console.log(`📦 API Nodo Local corriendo en:`);
  console.log(`🔹 http://localhost:${PORT}`);
  console.log(`🔹 http://${ipLocal}:${PORT} ← (usá esta en el navegador o desde React)`);
});
