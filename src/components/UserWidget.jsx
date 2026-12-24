import { Link } from 'react-router-dom'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { logout, authMessage } from '../firebase/auth'

export default function UserWidget() {
  const { user, loading } = useAuth()
  const [busy, setBusy] = useState(false)
  async function handleLogout() {
    setBusy(true)
    try { await logout(); toast.success('Sesión cerrada.') }
    catch (error) { toast.error(authMessage(error)) }
    finally { setBusy(false) }
  }
  if (loading) return <span className="muted" role="status">Validando sesión…</span>
  return user
    ? <div className="user-widget"><span className="user-email" title={user.email}>{user.email}</span><button className="text-button" disabled={busy} onClick={handleLogout}>Cerrar sesión</button></div>
    : <Link to="/login" className="account-link">Iniciar sesión</Link>
}