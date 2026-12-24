import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProducts } from '../firebase/db'
import { configError } from '../firebase/config'
import { useRemoteData } from '../hooks/useRemoteData'
import { categories } from '../utils/categories'
import ItemList from './ItemList'
import { ErrorMessage, Loading } from './Feedback'

export default function ItemListContainer() {
  const { category } = useParams()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const { loading, error, data, refresh } = useRemoteData(getProducts, category || '')
  const searchTerm = search.trim().toLocaleLowerCase('es')
  const items = (data || []).filter(item => `${item.name} ${item.brand}`.toLocaleLowerCase('es').includes(searchTerm))
  if (sort === 'default') items.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
  if (sort === 'menor') items.sort((a, b) => a.price - b.price)
  if (sort === 'mayor') items.sort((a, b) => b.price - a.price)

  return <section className="catalogo">
    <div className="contenedor">
      <h2>{category && categories[category] ? `Perfumes · ${categories[category]}` : 'Nuestra colección'}</h2>
      <p className="descripcion">Encontrá la fragancia perfecta para vos.</p>
      <div className="filtros">
        <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar perfume..." aria-label="Buscar perfume" />
        <select value={category || ''} onChange={e => { setSearch(''); navigate(e.target.value ? `/category/${e.target.value}` : '/catalogo') }} aria-label="Filtrar por categoría">
          <option value="">Todas las categorías</option>
          {Object.entries(categories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          {category && !categories[category] && <option value={category}>Otra categoría</option>}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Ordenar productos">
          <option value="default">Ordenar por</option>
          <option value="menor">Menor precio</option>
          <option value="mayor">Mayor precio</option>
        </select>
      </div>
      {loading ? <Loading>Cargando perfumes…</Loading> :
        error ? <ErrorMessage retry={refresh}>{configError || 'No se pudo cargar el catálogo. Revisá tu conexión e intentá nuevamente.'}</ErrorMessage> :
        items.length ? <ItemList items={items} /> :
        <div className="sin-resultados"><h3>No encontramos perfumes</h3><p>Probá con otro nombre, marca o categoría.</p>
          <Link to="/catalogo" onClick={() => setSearch('')} className="btn-principal">Ver toda la colección</Link>
        </div>}
    </div>
  </section>
}