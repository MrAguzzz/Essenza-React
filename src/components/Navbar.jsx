import { Link, NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'
import UserWidget from './UserWidget'

export default function Navbar() {
  return <header className="header">
    <nav className="navbar" aria-label="Navegación principal">
      <Link to="/" className="logo">ESSENZA</Link>
        <div className="nav-links">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/catalogo">Perfumes</NavLink>
        </div>
      <div className="nav-actions"><UserWidget /><CartWidget /></div>
    </nav>
  </header>
}