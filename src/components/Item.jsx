import { Link } from 'react-router-dom'
import { categoryName } from '../utils/categories'
import { money } from '../utils/cart'

export default function Item({ item }) {
  return <article className="producto-card">
    <Link to={`/item/${item.id}`} className="producto-imagen" aria-label={`Ver ${item.brand} ${item.name}`}>
      <img src={item.image} alt={`${item.brand} ${item.name}`} loading="lazy" />
    </Link>
    <div className="producto-info">
      <span className="producto-categoria">{categoryName(item.category)}</span>
      <p className="producto-marca">{item.brand}</p>
      <h3>{item.name}</h3>
      <p className="producto-descripcion">{item.description}</p>
      <p className="producto-precio">{money(item.price)}</p>
      <Link className="btn-agregar" to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  </article>
}