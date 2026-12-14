function Cartao({ titulo, valor }) {
  return (
    <div style={{background: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 10px #ddd'}}>
      <h3>{titulo}</h3>
      <p style={{fontSize: '24px', color: '#7C3AED', fontWeight: 'bold'}}>{valor}</p>
    </div>
  )
}
export default Cartao