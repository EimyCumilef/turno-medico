const coloresEspecialidad = {
  'Medicina General': { bg: '#e3f2fd', border: '#1a73e8', badge: '#1a73e8' },
  'Pediatría': { bg: '#fce4ec', border: '#e91e63', badge: '#e91e63' },
  'Ginecología': { bg: '#f3e5f5', border: '#9c27b0', badge: '#9c27b0' },
  'Traumatología': { bg: '#fff3e0', border: '#ff9800', badge: '#ff9800' },
  'Oftalmología': { bg: '#e8f5e9', border: '#4caf50', badge: '#4caf50' },
  'Psicología': { bg: '#ede7f6', border: '#673ab7', badge: '#673ab7' },
}

function TurnoCard({ turno, onEliminar, onEditar }) {
  const color = coloresEspecialidad[turno.especialidad] || {
    bg: '#f5f5f5', border: '#999', badge: '#999'
  }

  return (
    <div style={{
      backgroundColor: color.bg,
      border: `2px solid ${color.border}`,
      borderRadius: '12px',
      padding: '18px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 3px 10px rgba(0,0,0,0.07)'
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <h4 style={{ margin: 0, color: '#1a73e8', fontSize: '16px' }}>
            📅 {turno.paciente}
          </h4>
          <span style={{
            backgroundColor: color.badge,
            color: 'white',
            padding: '3px 10px',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 600
          }}>
            {turno.especialidad}
          </span>
        </div>
        <p style={{ margin: 0, color: '#555', fontSize: '13px' }}>
          🗓️ {turno.fecha} &nbsp;|&nbsp; 🕐 {turno.hora}
          {turno.medico && ` | 👨‍⚕️ Dr(a). ${turno.medico}`}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => onEditar(turno)}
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
          onClick={() => onEliminar(turno.id)}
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

export default TurnoCard
