import { Link } from 'react-router-dom'
function Login() {
  return (
    <div className="pagina-login">
      <div className="formulario-login">
        <h1>🏥 Clínica Vida Saudável</h1>
        <h2>Login</h2>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Senha" />
        <Link to="/dashboard"><button>Entrar</button></Link>
      </div>
    </div>
  )
}
export default Login