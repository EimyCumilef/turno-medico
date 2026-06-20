function Navbar({ paginaActual, setPaginaActual }) {
  return (
    <nav style={{
      background: 'linear-gradient(90deg, #1a73e8 0%, #0d47a1 100%)',
      padding: '0 30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '70px',
      boxShadow: '0 4px 12px rgba(26,115,232,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '28px' }}>🏥</span>
        <div>
          <h1 style={{ color: 'white', margin: 0, fontSize: '18px', fontWeight: 700 }}>
            TurnoMédico
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', margin: 0, fontSize: '11px' }}>
            CESFAM Los Alerces — Puerto Montt
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        {[
          { id: 'home', label: '🏠 Inicio' },
          { id: 'pacientes', label: '👥 Pacientes' },
          { id: 'turnos', label: '📅 Turnos' }
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setPaginaActual(id)}
            style={{
              backgroundColor: paginaActual === id ? 'white' : 'transparent',
              color: paginaActual === id ? '#1a73e8' : 'white',
              border: '2px solid rgba(255,255,255,0.6)',
              padding: '8px 18px',
              borderRadius: '25px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '14px',
              letterSpacing: '0.3px'
            }}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar