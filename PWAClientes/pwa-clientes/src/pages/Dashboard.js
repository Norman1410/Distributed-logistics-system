import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [envios, setEnvios] = useState([])
  const [cliente, setCliente] = useState(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    nombre: '',
    cedula: '',
    telefono: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    const cargarCliente = async () => {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error || !user) {
        await supabase.auth.signOut()
        navigate('/')
        return
      }

      const { data: clienteExistente } = await supabase
        .from('clientes')
        .select('*')
        .eq('correo', user.email)
        .single()

      if (clienteExistente) {
        setCliente(clienteExistente)
        fetchEnvios(clienteExistente.cedula)
      }

      setLoading(false)
    }

    cargarCliente()
  }, [navigate])

  const fetchEnvios = async (clienteId) => {
    const { data, error } = await supabase
      .from('envios')
      .select('*')
      .eq('cliente_id', clienteId)
      .order('fecha_envio', { ascending: false })

    if (error) console.error(error)
    else setEnvios(data)
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error || !user) {
      await supabase.auth.signOut()
      window.location.href = '/'
      return
    }

    const { error: insertError } = await supabase.from('clientes').insert([{
      nombre: formData.nombre,
      cedula: formData.cedula,
      telefono: formData.telefono,
      correo: user.email
    }])

    if (insertError) {
      alert('❌ Error al registrar cliente')
      console.error(insertError)
    } else {
      alert('✅ Cliente registrado correctamente')
      window.location.reload()
    }
  }

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  if (loading) return <p>Cargando...</p>

  if (!cliente) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Completa tu registro como cliente</h2>
        <form onSubmit={handleSubmit}>
          <input name="nombre" placeholder="Nombre completo" value={formData.nombre} onChange={handleChange} required />
          <input name="cedula" placeholder="Cédula" value={formData.cedula} onChange={handleChange} required />
          <input name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleChange} required />
          <button type="submit">Registrarme</button>
        </form>
      </div>
    )
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Mis envíos</h2>
      <button onClick={cerrarSesion} style={{ marginBottom: 15 }}>Cerrar sesión</button>

      {envios.length === 0 ? (
        <p>No hay envíos registrados.</p>
      ) : (
        <ul>
          {envios.map((e) => (
            <li key={e.id}>
              <strong>{e.codigo_qr}</strong> - {e.estado} - {new Date(e.fecha_envio).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
