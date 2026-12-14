import { Link } from 'react-router-dom'
function MenuLateral() {
  return (
    <nav style={{background: '#4C1D95', color: 'white', width: '200px', minHeight: '100vh', padding: '20px'}}>
      <Link to="/" style={{color: 'white', display: 'block', margin: '10px'}}>Login</Link>
      <Link to="/dashboard" style={{color: 'white', display: 'block', margin: '10px'}}>Dashboard</Link>
      <Link to="/pacientes" style={{color: 'white', display: 'block', margin: '10px'}}>Pacientes</Link>
      <Link to="/medicos" style={{color: 'white', display: 'block', margin: '10px'}}>Médicos</Link>
    </nav>
  )
}
export default MenuLateral