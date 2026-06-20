import { useState } from 'react'

function PacienteForm({ onAgregar }) {
  const [formulario, setFormulario] = useState({
    nombre: '',
    rut: '',
    telefono: '',
    email: ''
  })

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formulario.nombre || !formulario.rut) {
      alert('El nombre y RUT son obligatorios')
      return
    }
    onAgregar(formulario)
    setFormulario({ nombre: '', rut: '', telefono: '', email: '' })
  }

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '10px',
      border: '1px solid #ddd'
    }}>
      <h3 style={{ color: '#1a73e8', marginTop: 0 }}>Registrar Nuevo Paciente</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre completo *"
          value={formulario.nombre}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          name="rut"
          placeholder="RUT *"
          value={formulario.rut}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          name="telefono"
          placeholder="Teléfono"
          value={formulario.telefono}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formulario.email}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>
      <button type="submit" style={{
        marginTop: '15px',
        backgroundColor: '#1a73e8',
        color: 'white',
        border: 'none',
        padding: '10px 25px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px'
      }}>
        Agregar Paciente
      </button>
    </form>
  )
}

export default PacienteForm