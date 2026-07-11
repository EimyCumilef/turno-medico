import PacienteForm from '../components/PacienteForm'
import ListaPacientes from '../components/ListaPacientes'
import { useState } from 'react'

function Pacientes({ pacientes, setPacientes }) {
  const [filtro, setFiltro] = useState('')
  const [pacienteEditando, setPacienteEditando] = useState(null)

  const guardarPaciente = (datos) => {
    if (pacienteEditando) {
      setPacientes(
        pacientes.map(p => (p.id === pacienteEditando.id ? { ...p, ...datos } : p))
      )
      setPacienteEditando(null)
    } else {
      setPacientes([...pacientes, { ...datos, id: Date.now() }])
    }
  }

  const eliminarPaciente = (id) => {
    setPacientes(pacientes.filter(p => p.id !== id))
    if (pacienteEditando?.id === id) setPacienteEditando(null)
  }

  const iniciarEdicion = (paciente) => {
    setPacienteEditando(paciente)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelarEdicion = () => setPacienteEditando(null)

  const pacientesFiltrados = pacientes.filter(p =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase())
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
        borderRadius: '16px',
        padding: '25px 30px',
        color: 'white',
        marginBottom: '25px',
        boxShadow: '0 8px 24px rgba(26,115,232,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <span style={{ fontSize: '36px' }}>👥</span>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px' }}>Gestión de Pacientes</h2>
          <p style={{ margin: 0, opacity: 0.8, fontSize: '14px' }}>
            {pacientes.length} paciente(s) registrado(s)
          </p>
        </div>
      </div>

      <PacienteForm
        onGuardar={guardarPaciente}
        pacienteEditando={pacienteEditando}
        onCancelar={cancelarEdicion}
      />

      {/* Buscador */}
      <div style={{ margin: '20px 0', position: 'relative' }}>
        <span style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '18px'
        }}>🔍</span>
        <input
          type="text"
          placeholder="Buscar paciente por nombre..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{
            padding: '12px 12px 12px 40px',
            width: '100%',
            borderRadius: '10px',
            border: '2px solid #e0e0e0',
            fontSize: '15px',
            backgroundColor: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        />
      </div>

      <ListaPacientes
        pacientes={pacientesFiltrados}
        onEliminar={eliminarPaciente}
        onEditar={iniciarEdicion}
      />
    </div>
  )
}

export default Pacientes
