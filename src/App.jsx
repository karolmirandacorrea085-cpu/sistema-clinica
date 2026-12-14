import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Cabecalho from './components/Cabecalho'
import MenuLateral from './components/MenuLateral'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'

function App() {
  return (
    <BrowserRouter>
      <Cabecalho />
      <div style={{display: 'flex'}}>
        <MenuLateral />
        <div style={{padding: '20px', flex: 1}}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/medicos" element={<Medicos />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
export default App