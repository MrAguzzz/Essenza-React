import Item from './Item'

export default function ItemList({ items }) {
  return <div className="productos-grid">
    <p className="contador-resultados" role="status">Mostrando {items.length} {items.length === 1 ? 'perfume' : 'perfumes'}</p>
    {items.map(item => <Item key={item.id} item={item} />)}
  </div>
}