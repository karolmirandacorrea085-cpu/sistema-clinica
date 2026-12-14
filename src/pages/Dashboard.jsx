import Cartao from '../components/Cartao'
function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{display: 'flex', gap: '20px'}}>
        <Cartao titulo="Pacientes" valor="120" />
        <Cartao titulo="Médicos" valor="15" />
        <Cartao titulo="Consultas Hoje" valor="32" />
      </div>
    </div>
  )
}
export default Dashboard