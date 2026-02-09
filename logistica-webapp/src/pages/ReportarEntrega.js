import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const ReportarEntrega = () => {
  const [datos, setDatos] = useState({
    id_paquete: '',
    estado: '',
    observaciones: '',
    foto_url: '',
    firma_cliente: '',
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

    if (!nodoSeleccionado) {
      alert('⚠️ Selecciona una sucursal para confirmar la entrega');
      return;
    }

    const nodo = nodos.find(n => `${n.ip}:${n.puerto}` === nodoSeleccionado);
    if (!nodo) {
      alert('Nodo no encontrado');
      return;
    }

    const simulatedIp = nodo.nombre === 'Sucursal Heredia' ? '192.168.0.175' : '192.168.0.174';
    const url = `http://${nodo.ip}:${nodo.puerto}/entregas/reportar-entrega`;

    console.log('📦 Reportando a:', url);
    console.log('🛰️ IP simulada:', simulatedIp);
    console.log('📝 Datos:', datos);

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
        alert('✅ ¡Entrega registrada correctamente!');
        setDatos({
          id_paquete: '',
          estado: '',
          observaciones: '',
          foto_url: '',
          firma_cliente: '',
        });
        setNodoSeleccionado('');
      } else {
        alert('❌ Error al registrar la entrega');
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error de conexión con el nodo local');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Confirmar Entrega</h2>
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
          name="id_paquete"
          placeholder="ID del Paquete"
          value={datos.id_paquete}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <select
          name="estado"
          value={datos.estado}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Seleccione el estado</option>
          <option value="entregado">Entregado</option>
          <option value="fallido">Fallido</option>
        </select>

        <textarea
          name="observaciones"
          placeholder="Observaciones"
          value={datos.observaciones}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="foto_url"
          placeholder="URL de foto o firma"
          value={datos.foto_url}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="text"
          name="firma_cliente"
          placeholder="Firma digital (texto o base64)"
          value={datos.firma_cliente}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Confirmar Entrega
        </button>
      </form>
    </div>
  );
};

export default ReportarEntrega;
