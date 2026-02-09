import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AsignarRuta = () => {
  const [datos, setDatos] = useState({
    paqueteId: '',
    mensajero: '',
    vehiculo: '',
    ruta: '',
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
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nodo = nodos.find(n => `${n.ip}:${n.puerto}` === nodoSeleccionado);
    if (!nodo) {
      alert('⚠️ Nodo no encontrado');
      return;
    }

    try {
      const resp = await fetch(`http://${nodo.ip}:${nodo.puerto}/rutas/asignar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });

      if (resp.ok) {
        alert('✅ Ruta asignada correctamente');
        setDatos({ paqueteId: '', mensajero: '', vehiculo: '', ruta: '' });
        setNodoSeleccionado('');
      } else {
        alert('❌ Error al asignar ruta');
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error de conexión con el nodo');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Asignar Ruta a Paquete</h2>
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
          type="number"
          name="paqueteId"
          placeholder="ID del Paquete"
          value={datos.paqueteId}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="mensajero"
          placeholder="Nombre del mensajero"
          value={datos.mensajero}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="vehiculo"
          placeholder="Vehículo asignado"
          value={datos.vehiculo}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          name="ruta"
          placeholder="Descripción de la ruta"
          value={datos.ruta}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
        >
          Asignar Ruta
        </button>
      </form>
    </div>
  );
};

export default AsignarRuta;
