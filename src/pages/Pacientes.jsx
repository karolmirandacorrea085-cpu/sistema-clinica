import Cartao from '../components/Cartao'
function Pacientes() {
  return (
    <div>
      <h2>Pacientes</h2>
      <Cartao titulo="Maria Silva" valor="Consulta: 10h" />
      <Cartao titulo="João Souza" valor="Consulta: 11h" />
    </div>
  )
}
export default Pacientes