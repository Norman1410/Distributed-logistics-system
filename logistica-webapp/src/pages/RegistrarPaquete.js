import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const RegistrarPaquete = () => {
  const [datos, setDatos] = useState({
    cedula: '',
    destino: '',
    peso: '',
    descripcion: '',
  });

  const [nodos, setNodos] = useState([]);
  const [nodoSeleccionado, setNodoSeleccionado] = useState('');

  useEffect(() => {
    const cargarNodos = async () => {
      const { data, error } = await supabase
        .from('nodos_locales')
        .select('*')
        .eq('activo', true);
      if (data) setNodos(data);
      if (error) console.error('❌ Error cargando nodos:', error);
    };
    cargarNodos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos({
      ...datos,
      [name]: name === 'peso' ? parseFloat(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nodoSeleccionado) {
      alert('⚠️ Selecciona una sucursal para registrar el paquete');
      return;
    }

    // Busca el nodo completo por ID seleccionado
    const nodo = nodos.find(n => `${n.ip}:${n.puerto}` === nodoSeleccionado);
    if (!nodo) {
      alert('Nodo no encontrado');
      return;
    }

    const simulatedIp = nodo.nombre === 'Sucursal Heredia' ? '192.168.0.175' : '192.168.0.174';
    const url = `http://${nodo.ip}:${nodo.puerto}/paquetes`;

    console.log('🌐 Enviando a:', url);
    console.log('🛰️ IP simulada:', simulatedIp);

    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-simulated-ip': simulatedIp
        },
        body: JSON.stringify(datos),
      });

      if (resp.ok) {
        alert('✅ ¡Paquete registrado correctamente!');
        setDatos({ cedula: '', destino: '', peso: '', descripcion: '' });
        setNodoSeleccionado('');
      } else {
        alert('❌ Error al registrar el paquete');
      }
    } catch (err) {
      console.error('❌ Error de red:', err);
      alert('❌ Error de conexión con el nodo local');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Registrar Paquete</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <select
          value={nodoSeleccionado}
          onChange={(e) => setNodoSeleccionado(e.target.value)}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- Selecciona una sucursal --</option>
          {nodos.map((nodo) => (
            <option key={nodo.id} value={`${nodo.ip}:${nodo.puerto}`}>
              {nodo.nombre}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="cedula"
          placeholder="Cédula del Cliente"
          value={datos.cedula}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="destino"
          placeholder="Dirección de destino"
          value={datos.destino}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="number"
          step="0.01"
          name="peso"
          placeholder="Peso en kg"
          value={datos.peso}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          name="descripcion"
          placeholder="Descripción del contenido"
          value={datos.descripcion}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Registrar
        </button>
      </form>
    </div>
  );
};

export default RegistrarPaquete;
