import { useState, useEffect } from 'react'
import { validarRut, validarEmail, validarTelefono } from '../utils/validaciones'

const formularioVacio = { nombre: '', rut: '', telefono: '', email: '', comuna: '' }

function PacienteForm({ onGuardar, pacienteEditando, onCancelar }) {
  const [formulario, setFormulario] = useState(formularioVacio)
  const [errores, setErrores] = useState({})

  // Si se selecciona un paciente para editar, precargar el formulario
  useEffect(() => {
    if (pacienteEditando) {
      setFormulario({
        nombre: pacienteEditando.nombre || '',
        rut: pacienteEditando.rut || '',
        telefono: pacienteEditando.telefono || '',
        email: pacienteEditando.email || '',
        comuna: pacienteEditando.comuna || ''
      })
      setErrores({})
    }
  }, [pacienteEditando])

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value })
  }

  const validar = () => {
    const nuevosErrores = {}
    if (!formulario.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio'
    if (!formulario.rut.trim()) nuevosErrores.rut = 'El RUT es obligatorio'
    else if (!validarRut(formulario.rut)) nuevosErrores.rut = 'RUT inválido (ej: 12345678-5)'
    if (!validarEmail(formulario.email)) nuevosErrores.email = 'Email inválido'
    if (!validarTelefono(formulario.telefono)) nuevosErrores.telefono = 'Teléfono inválido'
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
        {pacienteEditando ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo *"
            value={formulario.nombre}
            onChange={handleChange}
            style={estiloInput('nombre')}
          />
          {errores.nombre && <p style={estiloError}>{errores.nombre}</p>}
        </div>

        <div>
          <input
            type="text"
            name="rut"
            placeholder="RUT * (ej: 12345678-5)"
            value={formulario.rut}
            onChange={handleChange}
            style={estiloInput('rut')}
          />
          {errores.rut && <p style={estiloError}>{errores.rut}</p>}
        </div>

        <div>
          <input
            type="text"
            name="telefono"
            placeholder="Teléfono"
            value={formulario.telefono}
            onChange={handleChange}
            style={estiloInput('telefono')}
          />
          {errores.telefono && <p style={estiloError}>{errores.telefono}</p>}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formulario.email}
            onChange={handleChange}
            style={estiloInput('email')}
          />
          {errores.email && <p style={estiloError}>{errores.email}</p>}
        </div>

        <input
          type="text"
          name="comuna"
          placeholder="Comuna (opcional)"
          value={formulario.comuna}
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
          {pacienteEditando ? 'Guardar Cambios' : 'Agregar Paciente'}
        </button>

        {pacienteEditando && (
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

export default PacienteForm
