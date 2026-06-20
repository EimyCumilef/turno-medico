import { useState } from 'react'

function TurnoForm({ onAgregar }) {
  const [formulario, setFormulario] = useState({
    paciente: '',
    especialidad: '',
    fecha: '',
    hora: '',
    medico: ''
  })

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formulario.paciente || !formulario.especialidad || !formulario.fecha || !formulario.hora) {
      alert('Paciente, especialidad, fecha y hora son obligatorios')
      return
    }
    onAgregar(formulario)
    setFormulario({ paciente: '', especialidad: '', fecha: '', hora: '', medico: '' })
  }

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '10px',
      border: '1px solid #ddd'
    }}>
      <h3 style={{ color: '#1a73e8', marginTop: 0 }}>Agendar Nuevo Turno</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <input
          type="text"
          name="paciente"
          placeholder="Nombre del paciente *"
          value={formulario.paciente}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <select
          name="especialidad"
          value={formulario.especialidad}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        >
          <option value="">Seleccionar especialidad *</option>
          <option value="Medicina General">Medicina General</option>
          <option value="Pediatría">Pediatría</option>
          <option value="Ginecología">Ginecología</option>
          <option value="Traumatología">Traumatología</option>
          <option value="Oftalmología">Oftalmología</option>
          <option value="Psicología">Psicología</option>
        </select>
        <input
          type="date"
          name="fecha"
          value={formulario.fecha}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="time"
          name="hora"
          value={formulario.hora}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="text"
          name="medico"
          placeholder="Nombre del médico"
          value={formulario.medico}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', gridColumn: 'span 2' }}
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
        Agendar Turno
      </button>
    </form>
  )
}

export default TurnoForm