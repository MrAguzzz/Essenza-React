import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { money } from '../utils/cart'

export default function CartItems() {
  const { cart, updateQuantity, removeItem } = useCart()
  return <div className="cart-items">
    {cart.map(item => <article className="carrito-item" key={item.id}>
      <Link to={`/item/${item.id}`}><img className="carrito-item-imagen" src={item.image} alt={item.name} /></Link>
      <div className="carrito-item-info">
        <h3><Link to={`/item/${item.id}`}>{item.name}</Link></h3>
        <p>{item.brand} · {money(item.price)} por unidad</p>
        <strong>{money(item.price * item.count)}</strong>
        <div className="controles-cantidad">
          <button aria-label={`Reducir cantidad de ${item.name}`} disabled={item.count <= 1} onClick={() => updateQuantity(item.id, item.count - 1)}>−</button>
          <span>{item.count}</span>
          <button aria-label={`Aumentar cantidad de ${item.name}`} disabled={item.count >= item.stock} onClick={() => updateQuantity(item.id, item.count + 1)}>+</button>
          <button className="btn-eliminar" onClick={() => removeItem(item.id)}>Eliminar</button>
        </div>
      </div>
    </article>)}
  </div>
}