import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [modo, setModo] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        const { data: { user }} = await supabase.auth.getUser()
        if (user) navigate('/dashboard')
        else await supabase.auth.signOut()
      }
    }

    check()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate('/dashboard')
    })

    return () => {
      listener?.subscription.unsubscribe()
    }
  }, [navigate])

  const manejarAccion = async (e) => {
    e.preventDefault()

    if (!modo) {
      alert('Selecciona si deseas iniciar sesión o registrarte')
      return
    }

    if (modo === 'login') {
      const { data, error } = await supabase
        .from('clientes')
        .select('*')
        .eq('correo', email)
        .single()

      if (error || !data) {
        alert('❌ Correo no registrado. Usa "Registrarse" primero.')
        return
      }
    }

    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) {
      alert('❌ Error al enviar enlace')
      console.error(error)
    } else {
      alert('📩 Revisa tu correo para continuar')
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Iniciar sesión o Registrarse</h2>
      <form onSubmit={manejarAccion}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: 10, padding: 8, width: '300px' }}
          required
        />
        <br />
        <button type="submit" onClick={() => setModo('login')} style={{ padding: '8px 16px', marginRight: 10 }}>
          Iniciar sesión
        </button>
        <button type="submit" onClick={() => setModo('registro')} style={{ padding: '8px 16px' }}>
          Registrarse
        </button>
      </form>
    </div>
  )
}
