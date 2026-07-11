# 🏥 TurnoMédico

Sistema de agendamiento de horas médicas desarrollado con React + Vite.

---

## 👤 Cliente y Problemática

**Cliente:** CESFAM "Los Alerces" — Puerto Montt, Chile  
**Contexto:** Centro de salud familiar público con alta demanda de atenciones diarias.  
**Problemática:** El agendamiento de horas se realiza por teléfono o de forma presencial, generando largas filas, pérdida de información y dificultad para gestionar la lista de espera.  
**Objetivo:** Digitalizar el proceso de agendamiento médico mediante una SPA que permita registrar pacientes, agendar turnos por especialidad y administrar la información de forma eficiente.

---

## 💡 Descripción de la Solución

TurnoMédico es una Single Page Application (SPA) que permite al personal del CESFAM gestionar pacientes y turnos médicos desde una interfaz moderna e intuitiva, sin necesidad de recargar la página.

---

## ✅ Funcionalidades Propuestas

- Registrar nuevos pacientes (nombre, RUT, teléfono, email)
- Listar y buscar pacientes registrados
- Agendar turnos médicos por especialidad, fecha y hora
- Listar y buscar turnos agendados
- Eliminar pacientes y turnos
- Ver estadísticas en tiempo real (total pacientes, turnos, especialidades)
- (Futuro) Modificar información de pacientes y turnos
- (Futuro) Persistencia de datos con localStorage
- (Futuro) Integración con API externa de especialidades médicas

---

## 🗂️ Estructura del Proyecto

## Avance Evaluación 4

### Funcionalidades agregadas sobre la base de la Evaluación 3

- **Persistencia de datos local**: pacientes y turnos ahora se guardan en `localStorage` mediante un hook personalizado (`useLocalStorage`), por lo que la información no se pierde al recargar la página.
- **CRUD completo**: se agregó la funcionalidad de **editar** pacientes y turnos (antes solo se podía crear, listar y eliminar). Los formularios ahora funcionan en modo "crear" o "editar" según corresponda, con botón de cancelar edición.
- **Integración con fuente de datos externa**: el formulario de agendamiento de turnos consume la API pública Nager.Date (`date.nager.at`) para obtener los feriados nacionales de Chile del año correspondiente. Si la fecha elegida para el turno coincide con un feriado, el formulario muestra un error y no permite agendar. (Se intentó primero usar la API de comunas del gobierno, `apis.digital.gob.cl/dpa`, pero se detectó que esa API fue oficialmente descontinuada y ya no responde; se reemplazó por esta alternativa activa y con soporte CORS).
- **Validaciones**: se agregó validación de RUT chileno (con cálculo real del dígito verificador), formato de email, formato de teléfono, y fecha de turno no puede ser anterior al día actual.
- **Manejo de errores**: la llamada a la API externa está encapsulada en try/catch, mostrando al usuario un mensaje de error si la comuna no se puede cargar, sin romper el resto del formulario.

### Estructura del proyecto actualizada

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── PacienteForm.jsx
│   ├── PacienteCard.jsx
│   ├── ListaPacientes.jsx
│   ├── TurnoForm.jsx
│   ├── TurnoCard.jsx
│   └── ListaTurnos.jsx
├── pages/
│   ├── Home.jsx
│   ├── Pacientes.jsx
│   └── Turnos.jsx
├── hooks/
│   └── useLocalStorage.js
├── services/
│   └── feriadosApi.js
├── utils/
│   └── validaciones.js
├── App.jsx
└── main.jsx
```

### Evidencia de uso de Inteligencia Artificial

Se utilizó Claude (Anthropic) como apoyo durante todo el desarrollo de la Evaluación 4, sobre la base de código ya construido en la Evaluación 3.

**Prompts utilizados (resumen):**
1. Se solicitó un análisis de los requerimientos de la pauta de Evaluación 4, comparándolos contra el proyecto ya existente, para identificar qué funcionalidades faltaban (persistencia, CRUD completo, integración externa, validaciones, manejo de errores).
2. Se pidió un plan paso a paso para implementar cada funcionalidad faltante.
3. Se subieron los archivos reales del proyecto (`App.jsx` y todos los componentes/páginas) y se solicitó que el código se generara adaptado específicamente a esos archivos.

**Recomendaciones obtenidas:**
- Usar un hook personalizado (`useLocalStorage`) en vez de duplicar lógica de `localStorage` en cada componente.
- Usar una API pública real como integración externa, relevante para el contexto del CESFAM (en vez de una API genérica sin relación con el proyecto). Al detectar en pruebas que la API de comunas del gobierno estaba descontinuada, se reemplazó por la API de feriados nacionales de Chile, que aporta valor directo al agendamiento de turnos.
- Validar el RUT con el algoritmo real de dígito verificador, no solo con una expresión regular simple.
- Convertir el campo de "paciente" en el formulario de turnos en un selector de pacientes ya registrados (cuando existan), para evitar inconsistencias entre nombres escritos a mano.

**Ajustes realizados por el estudiante:**
- Se probó la app en el navegador y se detectó que la API de comunas del gobierno no respondía ("Failed to fetch"), lo que llevó a decidir cambiarla por otra alternativa.
- Se verificó el funcionamiento real de la validación de fecha feriada probando con el 16 de julio de 2026 (feriado de Nuestra Señora del Carmen), confirmando que el sistema bloquea correctamente el agendamiento en esa fecha.

**Decisiones tomadas a partir de las sugerencias:**
- Se decidió reemplazar la API de comunas por la API de feriados nacionales de Chile (Nager.Date) porque, además de funcionar, aporta más valor real al negocio: evita que el CESFAM agende horas en un día no hábil.
- Se mantuvo el campo de comuna como texto libre en vez de eliminarlo, para no perder ese dato del paciente aunque ya no dependa de una API externa.

> Nota: esta sección debe complementarse con capturas de pantalla o enlaces a la conversación con la IA, según lo pida tu docente.
