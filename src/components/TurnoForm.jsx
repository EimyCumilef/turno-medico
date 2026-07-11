import { useState, useEffect } from 'react'
import { validarFechaNoPasada } from '../utils/validaciones'
import { obtenerFeriados } from '../services/feriadosApi'

const formularioVacio = { paciente: '', especialidad: '', fecha: '', hora: '', medico: '' }

function TurnoForm({ onGuardar, turnoEditando, onCancelar, pacientes = [] }) {
  const [formulario, setFormulario] = useState(formularioVacio)
  const [errores, setErrores] = useState({})

  // Integración con API externa: feriados nacionales de Chile (Nager.Date)
  const [feriadosPorAnio, setFeriadosPorAnio] = useState({})
  const [cargandoFeriados, setCargandoFeriados] = useState(false)
  const [errorFeriados, setErrorFeriados] = useState(null)

  useEffect(() => {
    if (turnoEditando) {
      setFormulario({
        paciente: turnoEditando.paciente || '',
        especialidad: turnoEditando.especialidad || '',
        fecha: turnoEditando.fecha || '',
        hora: turnoEditando.hora || '',
        medico: turnoEditando.medico || ''
      })
      setErrores({})
    }
  }, [turnoEditando])

  // Cada vez que cambia el año de la fecha elegida, se piden los feriados
  // de ese año (una sola vez por año, gracias al caché en feriadosPorAnio).
  useEffect(() => {
    if (!formulario.fecha) return
    const anio = formulario.fecha.split('-')[0]
    if (feriadosPorAnio[anio]) return

    setCargandoFeriados(true)
    setErrorFeriados(null)
    obtenerFeriados(anio)
      .then((datos) => {
        setFeriadosPorAnio(prev => ({ ...prev, [anio]: datos.map(f => f.date) }))
      })
      .catch((err) => setErrorFeriados(err.message))
      .finally(() => setCargandoFeriados(false))
  }, [formulario.fecha])

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value })
  }

  const validar = () => {
    const nuevosErrores = {}
    if (!formulario.paciente) nuevosErrores.paciente = 'Selecciona o escribe un paciente'
    if (!formulario.especialidad) nuevosErrores.especialidad = 'La especialidad es obligatoria'

    if (!formulario.fecha) {
      nuevosErrores.fecha = 'La fecha es obligatoria'
    } else if (!validarFechaNoPasada(formulario.fecha)) {
      nuevosErrores.fecha = 'La fecha no puede ser anterior a hoy'
    } else {
      const anio = formulario.fecha.split('-')[0]
      if (feriadosPorAnio[anio]?.includes(formulario.fecha)) {
        nuevosErrores.fecha = 'Ese día es feriado nacional, elige otra fecha'
      }
    }

    if (!formulario.hora) nuevosErrores.hora = 'La hora es obligatoria'
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validar()) return
    onGuardar(formulario)
    setFormulario(formularioVacio)
    setErrores({})
  }

  const handleCancelar = () => {
    setFormulario(formularioVacio)
    setErrores({})
    onCancelar()
  }

  const hoy = new Date().toISOString().split('T')[0]

  const estiloInput = (campo) => ({
    padding: '10px',
    borderRadius: '5px',
    border: `1px solid ${errores[campo] ? '#e53935' : '#ccc'}`,
    width: '100%'
  })

  const estiloError = { color: '#e53935', fontSize: '12px', margin: '4px 0 0' }

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '10px',
      border: '1px solid #ddd'
    }}>
      <h3 style={{ color: '#1a73e8', marginTop: 0 }}>
        {turnoEditando ? 'Editar Turno' : 'Agendar Nuevo Turno'}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div>
          {pacientes.length > 0 ? (
            <select
              name="paciente"
              value={formulario.paciente}
              onChange={handleChange}
              style={estiloInput('paciente')}
            >
              <option value="">Seleccionar paciente *</option>
              {pacientes.map(p => (
                <option key={p.id} value={p.nombre}>{p.nombre}</option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              name="paciente"
              placeholder="Nombre del paciente *"
              value={formulario.paciente}
              onChange={handleChange}
              style={estiloInput('paciente')}
            />
          )}
          {errores.paciente && <p style={estiloError}>{errores.paciente}</p>}
        </div>

        <div>
          <select
            name="especialidad"
            value={formulario.especialidad}
            onChange={handleChange}
            style={estiloInput('especialidad')}
          >
            <option value="">Seleccionar especialidad *</option>
            <option value="Medicina General">Medicina General</option>
            <option value="Pediatría">Pediatría</option>
            <option value="Ginecología">Ginecología</option>
            <option value="Traumatología">Traumatología</option>
            <option value="Oftalmología">Oftalmología</option>
            <option value="Psicología">Psicología</option>
          </select>
          {errores.especialidad && <p style={estiloError}>{errores.especialidad}</p>}
        </div>

        <div>
          <input
            type="date"
            name="fecha"
            min={hoy}
            value={formulario.fecha}
            onChange={handleChange}
            style={estiloInput('fecha')}
          />
          {errores.fecha && <p style={estiloError}>{errores.fecha}</p>}
          {!errores.fecha && cargandoFeriados && (
            <p style={{ fontSize: '12px', color: '#999', margin: '4px 0 0' }}>Verificando feriados...</p>
          )}
          {!errores.fecha && errorFeriados && (
            <p style={{ fontSize: '12px', color: '#e53935', margin: '4px 0 0' }}>⚠️ {errorFeriados}</p>
          )}
        </div>

        <div>
          <input
            type="time"
            name="hora"
            value={formulario.hora}
            onChange={handleChange}
            style={estiloInput('hora')}
          />
          {errores.hora && <p style={estiloError}>{errores.hora}</p>}
        </div>

        <input
          type="text"
          name="medico"
          placeholder="Nombre del médico"
          value={formulario.medico}
          onChange={handleChange}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', gridColumn: 'span 2' }}
        />
      </div>

      <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
        <button type="submit" style={{
          backgroundColor: '#1a73e8',
          color: 'white',
          border: 'none',
          padding: '10px 25px',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px'
        }}>
          {turnoEditando ? 'Guardar Cambios' : 'Agendar Turno'}
        </button>

        {turnoEditando && (
          <button type="button" onClick={handleCancelar} style={{
            backgroundColor: '#999',
            color: 'white',
            border: 'none',
            padding: '10px 25px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default TurnoForm
