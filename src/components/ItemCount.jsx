import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCart } from '../hooks/useCart'
import { available } from '../utils/cart'

export default function ItemCount({ item }) {
  const { cart, addToCart } = useCart()
  const [selected, setSelected] = useState(1)
  const remaining = available(cart, item)
  const count = Math.min(selected, remaining)
  function add() {
    if (count < 1 || count > remaining) return
    addToCart(item, count)
    setSelected(1)
    toast.success('Perfume agregado al carrito.')
  }
  return <div className="item-count">
    <p className="muted">{remaining > 0 ? `${remaining} unidades disponibles para agregar` : item.stock > 0 ? 'Ya agregaste todo el stock disponible.' : 'Sin stock'}</p>
    <div className="controles-cantidad">
      <button aria-label="Reducir cantidad" disabled={count <= 1} onClick={() => setSelected(count - 1)}>−</button>
      <span aria-live="polite">{count}</span>
      <button aria-label="Aumentar cantidad" disabled={count >= remaining} onClick={() => setSelected(count + 1)}>+</button>
    </div>
    <button className="btn-agregar" disabled={remaining < 1} onClick={add}>Agregar al carrito</button>
    <Link to="/cart" className="btn-carrito detail-cart">Ver carrito</Link>
  </div>
}