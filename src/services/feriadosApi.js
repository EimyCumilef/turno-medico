// Integración con información externa (Requisito 6 / Evaluación 4)
// Consume la API pública Nager.Date para obtener los feriados nacionales
// de Chile de un año determinado, y así evitar agendar turnos médicos
// en un día feriado. Documentación: https://date.nager.at/api
//
// Nota: originalmente se usó la API de comunas del gobierno
// (apis.digital.gob.cl/dpa), pero esa API fue descontinuada y dejó de
// responder. Se reemplazó por esta, que sí está activa y soporta CORS.

export async function obtenerFeriados(anio) {
  const respuesta = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${anio}/CL`)

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener el listado de feriados. Intenta nuevamente.')
  }

  return respuesta.json()
}
