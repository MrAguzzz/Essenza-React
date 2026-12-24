import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useRemoteData } from '../hooks/useRemoteData'
import { getOrder } from '../firebase/db'
import { money } from '../utils/cart'
import { Loading, ErrorMessage } from './Feedback'

function OrderReceipt({ id }) {
  const { loading, error, data, refresh } = useRemoteData(getOrder, id)
  if (loading) return <Loading>Cargando confirmación…</Loading>
  if (error) return <ErrorMessage retry={refresh}>No se pudo consultar esta orden. Verificá que estés usando la cuenta correcta.</ErrorMessage>
  if (!data) return <ErrorMessage>Esta orden no existe.</ErrorMessage>
  return <div className="surface receipt">
    <span className="receipt-check" aria-hidden="true">✓</span>
    <h1>¡Gracias por tu compra!</h1>
    <p>Tu orden fue registrada correctamente.</p>
    <div className="receipt-id"><p className="muted">ID de la orden</p><strong>{data.id}</strong></div>
    <ul className="summary-items">{data.items.map(item => <li key={item.id}><span>{item.name} × {item.count}</span><strong>{money(item.price * item.count)}</strong></li>)}</ul>
    <p className="receipt-total">Total: <strong>{money(data.total)}</strong></p>
    <Link className="btn-principal" to="/catalogo">Volver a la colección</Link>
  </div>
}

export default function OrderConfirmation() {
  const { id } = useParams()
  const { user, loading, error } = useAuth()
  return <section className="page contenedor confirmation-page">
    {loading ? <Loading>Validando sesión…</Loading> : error ? <ErrorMessage>{error}</ErrorMessage> : !user ?
      <div className="sin-resultados"><h3>Iniciá sesión para consultar tu orden.</h3><Link to="/login" className="btn-principal">Iniciar sesión</Link></div> :
      <OrderReceipt id={id} />}
  </section>
}