import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

export default function CartWidget() {
  const { cartCount } = useCart()
  return <Link className="btn-carrito" to="/cart">Carrito ({cartCount})</Link>
}