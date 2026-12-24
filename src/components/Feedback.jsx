export function Loading({ children = 'Cargando…' }) {
  return <div className="sin-resultados feedback" role="status"><span className="spinner" /> <p>{children}</p></div>
}
export function ErrorMessage({ children, retry }) {
  return <div className="sin-resultados feedback" role="alert">
    <h3>No pudimos completar la operación</h3>
    <p>{children}</p>
    {retry && <button className="btn-carrito" onClick={retry}>Reintentar</button>}
  </div>
}