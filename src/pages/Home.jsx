function Home({ totalPacientes = 0, totalTurnos = 0 }) {
  const stats = [
    { icon: '👥', label: 'Pacientes Registrados', valor: totalPacientes, color: '#1a73e8' },
    { icon: '📅', label: 'Turnos Agendados', valor: totalTurnos, color: '#0d47a1' },
    { icon: '🩺', label: 'Especialidades', valor: 6, color: '#1565c0' },
  ]

  const especialidades = [
    { nombre: 'Medicina General', icon: '🩺', color: '#e3f2fd' },
    { nombre: 'Pediatría', icon: '👶', color: '#fce4ec' },
    { nombre: 'Ginecología', icon: '👩‍⚕️', color: '#f3e5f5' },
    { nombre: 'Traumatología', icon: '🦴', color: '#fff3e0' },
    { nombre: 'Oftalmología', icon: '👁️', color: '#e8f5e9' },
    { nombre: 'Psicología', icon: '🧠', color: '#ede7f6' },
  ]

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1a73e8, #0d47a1)',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        color: 'white',
        marginBottom: '30px',
        boxShadow: '0 8px 24px rgba(26,115,232,0.3)'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '10px' }}>🏥</div>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '10px' }}>
          Bienvenido a TurnoMédico
        </h1>
        <p style={{ fontSize: '16px', opacity: 0.85 }}>
          Sistema de agendamiento de horas médicas del CESFAM Los Alerces, Puerto Montt.
        </p>
      </div>

      {/* Estadísticas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            borderTop: `4px solid ${stat.color}`
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{stat.icon}</div>
            <div style={{ fontSize: '36px', fontWeight: 700, color: stat.color }}>{stat.valor}</div>
            <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Especialidades */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '25px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      }}>
        <h2 style={{ color: '#1a73e8', marginBottom: '20px', fontSize: '18px' }}>
          🩺 Especialidades Disponibles
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {especialidades.map((esp, i) => (
            <div key={i} style={{
              backgroundColor: esp.color,
              borderRadius: '10px',
              padding: '15px',
              textAlign: 'center',
              fontWeight: 600,
              fontSize: '14px',
              color: '#333'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>{esp.icon}</div>
              {esp.nombre}
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home