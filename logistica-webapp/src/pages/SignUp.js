// src/pages/SignUp.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // Asegúrate que esta ruta sea correcta

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [clave, setClave] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setMensaje('');

    const { error } = await supabase.auth.signUp({
      email,
      password: clave,
    });

    if (error) {
      setMensaje('Error al registrarse: ' + error.message);
    } else {
      setMensaje('Registro exitoso. Revisa tu correo para confirmar.');
      setTimeout(() => navigate('/'), 3000); // Redirigir después de 3 segundos
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSignUp} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-4">Registrarse</h2>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Crear Cuenta
        </button>

        {mensaje && <p className="mt-4 text-center text-sm text-blue-600">{mensaje}</p>}

        <p className="mt-4 text-sm text-center">
          ¿Ya tienes cuenta?{' '}
          <a href="/" className="text-blue-600 hover:underline">Inicia sesión</a>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
