import { Link, useParams } from 'react-router-dom'
import { getProductDetail } from '../firebase/db'
import { configError } from '../firebase/config'
import { useRemoteData } from '../hooks/useRemoteData'
import { ErrorMessage, Loading } from './Feedback'
import ItemDetail from './ItemDetail'

export default function ItemDetailContainer() {
  const { id } = useParams()
  const { loading, error, data, refresh } = useRemoteData(getProductDetail, id)
  return <section className="page contenedor">
    <Link to="/catalogo" className="back-link">← Volver a la colección</Link>
    {loading ? <Loading>Cargando detalle…</Loading> :
      error ? <ErrorMessage retry={refresh}>{configError || 'No se pudo obtener este perfume. Intentá nuevamente.'}</ErrorMessage> :
      !data ? <div className="sin-resultados"><h3>Este perfume no existe</h3><p>Volvé al catálogo para explorar otros productos.</p></div> :
      <ItemDetail item={data} />}
  </section>
}