import PacienteCard from './PacienteCard'

function ListaPacientes({ pacientes, onEliminar, onEditar }) {
  if (pacientes.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px',
        color: '#999',
        backgroundColor: '#f9f9f9',
        borderRadius: '10px',
        border: '1px dashed #ddd'
      }}>
        <p style={{ fontSize: '18px' }}>No hay pacientes registrados aún.</p>
        <p style={{ fontSize: '14px' }}>Usa el formulario para agregar el primero.</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ color: '#555' }}>Total: <strong>{pacientes.length}</strong> paciente(s)</p>
      {pacientes.map(paciente => (
        <PacienteCard
          key={paciente.id}
          paciente={paciente}
          onEliminar={onEliminar}
          onEditar={onEditar}
        />
      ))}
    </div>
  )
}

export default ListaPacientes
