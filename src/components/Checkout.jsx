import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../hooks/useAuth'
import { createOrder } from '../firebase/db'
import { Loading, ErrorMessage } from './Feedback'
import EmptyCart from './EmptyCart'
import OrderSummary from './OrderSummary'

export default function Checkout() {
  const { user, loading, error: authError } = useAuth()
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submitted = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitted.current || !user || !cart.length) return
    const form = new FormData(event.currentTarget)
    const buyer = {
      name: String(form.get('name') || '').trim(),
      phone: String(form.get('phone') || '').trim(),
      address: String(form.get('address') || '').trim(),
    }
    if (!buyer.name || !buyer.phone || !buyer.address) {
      setError('Completá todos los datos de entrega.')
      return
    }
    setError('')
    submitted.current = true
    setBusy(true)
    try {
      const id = await createOrder(user, buyer, cart)
      clearCart()
      navigate(`/order/${id}`, { replace: true })
    } catch (err) {
      const message = err.code ? 'No pudimos guardar tu orden. Revisá tu conexión o los permisos e intentá nuevamente.' : err.message
      setError(message)
    } finally {
      submitted.current = false
      setBusy(false)
    }
  }

  let content
  if (loading) content = <Loading>Validando sesión…</Loading>
  else if (!cart.length) content = <EmptyCart />
  else if (authError) content = <ErrorMessage>{authError}</ErrorMessage>
  else if (!user) content = (
    <div className="purchase-grid">
      <div className="surface">
        <h2>Iniciá sesión para continuar</h2>
        <p className="muted checkout-note">Tu carrito se conservará mientras ingresás o creás una cuenta.</p>
        <Link className="btn-agregar" to="/login?next=checkout">Iniciar sesión</Link>
        <p className="auth-switch">¿No tenés cuenta? <Link to="/register?next=checkout">Registrate</Link></p>
      </div>
      <OrderSummary checkout />
    </div>
  )
  else content = (
    <div className="purchase-grid">
      <div className="surface">
        <h2>Datos de entrega</h2>
        <form className="formulario-compra" onSubmit={handleSubmit}>
          <label htmlFor="buyer-name">Nombre y apellido</label>
          <input id="buyer-name" name="name" autoComplete="name" maxLength={120} required disabled={busy} />
          <label htmlFor="buyer-email">Correo electrónico</label>
          <input id="buyer-email" type="email" value={user.email || ''} readOnly />
          <label htmlFor="buyer-phone">Teléfono</label>
          <input id="buyer-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required disabled={busy} />
          <label htmlFor="buyer-address">Dirección de entrega</label>
          <input id="buyer-address" name="address" autoComplete="street-address" maxLength={250} required disabled={busy} />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn-agregar" disabled={busy}>{busy ? 'Registrando orden…' : 'Confirmar compra'}</button>
          {busy && <p role="status" className="muted">Esperando confirmación de Firebase.</p>}
        </form>
        <p className="form-hint muted checkout-note">La compra es una demostración académica. No se realizará ningún cobro.</p>
      </div>
      <OrderSummary checkout />
    </div>
  )
  return <section className="page contenedor">
    <h1>Finalizar compra</h1>
    {content}
  </section>
}