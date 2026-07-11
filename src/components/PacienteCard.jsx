function PacienteCard({ paciente, onEliminar, onEditar }) {
  return (
    <div style={{
      backgroundColor: 'white',
      border: '2px solid #e3f2fd',
      borderRadius: '12px',
      padding: '18px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 3px 10px rgba(0,0,0,0.07)',
      borderLeft: '4px solid #1a73e8'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{
          backgroundColor: '#e3f2fd',
          borderRadius: '50%',
          width: '48px',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px',
          flexShrink: 0
        }}>
          👤
        </div>
        <div>
          <h4 style={{ margin: 0, color: '#1a73e8', fontSize: '16px' }}>
            {paciente.nombre}
          </h4>
          <p style={{ margin: '4px 0 0', color: '#666', fontSize: '13px' }}>
            🪪 {paciente.rut}
            {paciente.telefono && ` | 📞 ${paciente.telefono}`}
            {paciente.email && ` | ✉️ ${paciente.email}`}
            {paciente.comuna && ` | 📍 ${paciente.comuna}`}
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => onEditar(paciente)}
          style={{
            backgroundColor: '#1a73e8',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px'
          }}>
          ✏️ Editar
        </button>
        <button
          onClick={() => onEliminar(paciente.id)}
          style={{
            backgroundColor: '#e53935',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px'
          }}>
          🗑️ Eliminar
        </button>
      </div>
    </div>
  )
}

export default PacienteCard
