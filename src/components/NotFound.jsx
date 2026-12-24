import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="page contenedor"><div className="sin-resultados"><h1>Página no encontrada</h1><p>La dirección que buscás no está disponible.</p><Link to="/" className="btn-principal">Volver al inicio</Link></div></section>
}