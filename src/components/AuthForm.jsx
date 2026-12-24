import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { login, register, authMessage } from '../firebase/auth'
import { Loading } from './Feedback'

export default function AuthForm({ mode }) {
  const { user, loading, error: sessionError } = useAuth()
  const [searchParams] = useSearchParams()
  const next = searchParams.get('next') === 'checkout' ? '/checkout' : '/catalogo'
  const nextQuery = next === '/checkout' ? '?next=checkout' : ''
  const isRegister = mode === 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (loading) return <section className="page contenedor"><Loading>Validando sesión…</Loading></section>
  if (user) return <Navigate to={next} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    setError('')
    setBusy(true)
    try {
      await (isRegister ? register : login)(email.trim(), password)
    } catch (err) {
      setError(authMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return <section className="page contenedor auth-page">
    <div className="surface auth-card">
      <h1>{isRegister ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
      <p className="muted">{next === '/checkout' ? 'Identificate para continuar con tu compra.' : isRegister ? 'Registrate para realizar tus compras.' : 'Ingresá con tu cuenta de Essenza.'}</p>
      <form className="formulario-compra" onSubmit={handleSubmit}>
        <label htmlFor="auth-email">Correo electrónico</label>
        <input id="auth-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={busy} />
        <label htmlFor="auth-password">Contraseña</label>
        <input id="auth-password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 6 : undefined} required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} />
        {isRegister && <p className="muted form-hint">Usá al menos 6 caracteres.</p>}
        {(error || sessionError) && <p className="form-error" role="alert">{error || sessionError}</p>}
        <button type="submit" className="btn-agregar" disabled={busy}>{busy ? 'Procesando…' : isRegister ? 'Crear cuenta' : 'Iniciar sesión'}</button>
      </form>
      <p className="auth-switch">{isRegister ? '¿Ya tenés una cuenta?' : '¿Todavía no tenés una cuenta?'} <Link to={`${isRegister ? '/login' : '/register'}${nextQuery}`}>{isRegister ? 'Iniciar sesión' : 'Registrate'}</Link></p>
    </div>
  </section>
}