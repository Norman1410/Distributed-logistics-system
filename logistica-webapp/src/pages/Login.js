import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const Login = () => {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  // Simula la IP del nodo actual (ajustar si estás usando otro nodo)
  const ipSimulada = '192.168.0.175'; // ← Nodo Heredia (puerto 3001)

  const handleLogin = async (e) => {
    e.preventDefault();
    setMensaje('');

    try {
      // Verificar si este nodo está autorizado (en el backend central)
      const res = await fetch('http://localhost:4000/api/validar-ip', {
        headers: {
          'x-simulated-ip': ipSimulada
        }
      });

      const data = await res.json();

      if (!data.autorizado) {
        setMensaje('Este nodo no está autorizado para acceder.');
        return;
      }

      // Continuar con login en Supabase
      const { error } = await supabase.auth.signInWithPassword({
        email: usuario,
        password: clave,
      });

      if (error) {
        setMensaje('Credenciales inválidas: ' + error.message);
      } else {
        // Guardar IP simulada para uso futuro (opcional)
        localStorage.setItem('ipNodoActual', ipSimulada);
        navigate('/dashboard');
      }

    } catch (err) {
      setMensaje('Error de red al validar IP o iniciar sesión.');
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Entrar
        </button>

        {mensaje && <p className="mt-4 text-center text-sm text-red-600">{mensaje}</p>}

        <p className="mt-4 text-sm text-center">
          ¿No tienes cuenta?{' '}
          <a href="/signup" className="text-blue-600 hover:underline">Regístrate aquí</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
