import { Link } from 'react-router-dom'
export default function Hero() {
  return <section className="hero">
    <div className="hero-contenido">
      <p className="subtitulo">FRAGANCIAS EXCLUSIVAS</p>
      <h1>Descubrí tu próxima esencia</h1>
      <p>Explorá nuestra colección de perfumes de diseñador y fragancias árabes.</p>
      <Link to="/catalogo" className="btn-principal">Explorar colección</Link>
    </div>
  </section>
}