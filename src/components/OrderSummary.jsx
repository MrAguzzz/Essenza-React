import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { money } from '../utils/cart'

export default function OrderSummary({ checkout = false }) {
  const { cart, cartCount, total } = useCart()
  return <aside className="surface order-summary">
    <h2>Resumen de compra</h2>
    {checkout && <ul className="summary-items">
      {cart.map(item => <li key={item.id}><span>{item.name} × {item.count}</span><strong>{money(item.price * item.count)}</strong></li>)}
    </ul>}
    <div className="carrito-footer">
      <p><span>Unidades</span><span>{cartCount}</span></p>
      <p><strong>Total</strong><strong>{money(total)}</strong></p>
      {!checkout && <Link to="/checkout" className="btn-agregar">Finalizar compra</Link>}
      <Link className="back-link" to={checkout ? '/cart' : '/catalogo'}>{checkout ? 'Editar carrito' : 'Seguir comprando'}</Link>
    </div>
  </aside>
}