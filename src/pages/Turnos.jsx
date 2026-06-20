import TurnoForm from '../components/TurnoForm'
import ListaTurnos from '../components/ListaTurnos'
import { useState } from 'react'

function Turnos({ turnos, setTurnos }) {
  const [filtro, setFiltro] = useState('')

  const agregarTurno = (turno) => {
    setTurnos([...turnos, { ...turno, id: Date.now() }])
  }

  const eliminarTurno = (id) => {
    setTurnos(turnos.filter(t => t.id !== id))
  }

  const turnosFiltrados = turnos.filter(t =>
    t.paciente.toLowerCase().includes(filtro.toLowerCase())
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
        <span style={{ fontSize: '36px' }}>📅</span>
        <div>
          <h2 style={{ margin: 0, fontSize: '22px' }}>Gestión de Turnos</h2>
          <p style={{ margin: 0, opacity: 0.8, fontSize: '14px' }}>
            {turnos.length} turno(s) agendado(s)
          </p>
        </div>
      </div>

      <TurnoForm onAgregar={agregarTurno} />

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
          placeholder="Buscar turno por nombre de paciente..."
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

      <ListaTurnos
        turnos={turnosFiltrados}
        onEliminar={eliminarTurno}
      />
    </div>
  )
}

export default Turnos