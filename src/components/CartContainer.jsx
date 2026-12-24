import { useCart } from '../hooks/useCart'
import CartItems from './CartItems'
import EmptyCart from './EmptyCart'
import OrderSummary from './OrderSummary'

export default function CartContainer() {
  const { cart, clearCart } = useCart()
  return <section className="page contenedor">
    <h1>Tu carrito</h1>
    {cart.length === 0 ? <EmptyCart /> :
      <div className="purchase-grid">
        <div className="surface">
          <div className="carrito-encabezado">
            <h2>Productos seleccionados</h2>
            <button className="text-button remove-action" onClick={clearCart}>Vaciar carrito</button>
          </div>
          <CartItems />
        </div>
        <OrderSummary />
      </div>}
  </section>
}