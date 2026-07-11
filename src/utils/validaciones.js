// Funciones de validación reutilizables para los formularios de la app.

/**
 * Valida un RUT chileno usando el algoritmo del dígito verificador (módulo 11).
 * Acepta formatos como "12345678-9" o "12.345.678-9".
 */
export function validarRut(rut) {
  if (!rut) return false

  const limpio = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase().trim()
  if (limpio.length < 2) return false

  const cuerpo = limpio.slice(0, -1)
  const dv = limpio.slice(-1)
  if (!/^\d+$/.test(cuerpo)) return false

  let suma = 0
  let multiplo = 2
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * multiplo
    multiplo = multiplo === 7 ? 2 : multiplo + 1
  }

  const resto = 11 - (suma % 11)
  let dvEsperado
  if (resto === 11) dvEsperado = '0'
  else if (resto === 10) dvEsperado = 'K'
  else dvEsperado = String(resto)

  return dv === dvEsperado
}

/** Email es opcional; si se ingresa, debe tener formato válido. */
export function validarEmail(email) {
  if (!email || !email.trim()) return true
  return /^\S+@\S+\.\S+$/.test(email.trim())
}

/** Teléfono es opcional; si se ingresa, debe tener formato razonable. */
export function validarTelefono(telefono) {
  if (!telefono || !telefono.trim()) return true
  return /^[0-9+\s-]{7,15}$/.test(telefono.trim())
}

/** La fecha de un turno no puede ser anterior a hoy. */
export function validarFechaNoPasada(fecha) {
  if (!fecha) return false
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const fechaTurno = new Date(`${fecha}T00:00:00`)
  return fechaTurno >= hoy
}
