import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Panel de Logística</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/registrar" className="p-6 bg-white rounded shadow hover:bg-blue-100">
          📦 Registrar Paquete
        </Link>

        <Link to="/escaner" className="p-6 bg-white rounded shadow hover:bg-green-100">
          🔍 Escanear Código QR
        </Link>

        <Link to="/entrega" className="p-6 bg-white rounded shadow hover:bg-yellow-100">
          ✅ Confirmar Entrega
        </Link>

        <Link to="/asignar-ruta" className="p-6 bg-white rounded shadow hover:bg-purple-100">
          🚚 Asignar Ruta
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
