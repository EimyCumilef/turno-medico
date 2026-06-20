import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Pacientes from './pages/Pacientes'
import Turnos from './pages/Turnos'
import './App.css'

function App() {
  const [paginaActual, setPaginaActual] = useState('home')
  const [pacientes, setPacientes] = useState([])
  const [turnos, setTurnos] = useState([])

  const renderPagina = () => {
    switch (paginaActual) {
      case 'home':
        return <Home totalPacientes={pacientes.length} totalTurnos={turnos.length} />
      case 'pacientes':
        return <Pacientes pacientes={pacientes} setPacientes={setPacientes} />
      case 'turnos':
        return <Turnos turnos={turnos} setTurnos={setTurnos} />
      default:
        return <Home totalPacientes={pacientes.length} totalTurnos={turnos.length} />
    }
  }

  return (
    <div>
      <Navbar paginaActual={paginaActual} setPaginaActual={setPaginaActual} />
      <main>
        {renderPagina()}
      </main>
    </div>
  )
}

export default App