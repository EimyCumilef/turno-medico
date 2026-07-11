import TurnoCard from './TurnoCard'

function ListaTurnos({ turnos, onEliminar, onEditar }) {
  if (turnos.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px',
        color: '#999',
        backgroundColor: '#f9f9f9',
        borderRadius: '10px',
        border: '1px dashed #ddd'
      }}>
        <p style={{ fontSize: '18px' }}>No hay turnos agendados aún.</p>
        <p style={{ fontSize: '14px' }}>Usa el formulario para agendar el primero.</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ color: '#555' }}>Total: <strong>{turnos.length}</strong> turno(s)</p>
      {turnos.map(turno => (
        <TurnoCard
          key={turno.id}
          turno={turno}
          onEliminar={onEliminar}
          onEditar={onEditar}
        />
      ))}
    </div>
  )
}

export default ListaTurnos
