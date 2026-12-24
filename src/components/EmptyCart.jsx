import { Link } from 'react-router-dom'
export default function EmptyCart() {
  return <div className="sin-resultados"><h3>Tu carrito está vacío.</h3><p>Explorá nuestra colección para encontrar tu próxima esencia.</p><Link to="/catalogo" className="btn-principal">Ver perfumes</Link></div>
}