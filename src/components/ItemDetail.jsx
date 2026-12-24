import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'
import { categoryName } from '../utils/categories'
import { money } from '../utils/cart'

export default function ItemDetail({ item }) {
  return <div className="detail-grid">
    <div className="detail-image"><img src={item.image} alt={`${item.brand} ${item.name}`} /></div>
    <div className="detail-info">
      <Link to={`/category/${item.category}`} className="producto-categoria">{categoryName(item.category)}</Link>
      <p className="producto-marca">{item.brand}</p>
      <h1>{item.name}</h1>
      <p className="detail-description">{item.description}</p>
      <p className="producto-precio">{money(item.price)}</p>
      <p className="stock-text">Stock: {item.stock} unidades</p>
      <ItemCount key={item.id} item={item} />
    </div>
  </div>
}