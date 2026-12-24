import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, configError } from '../firebase/config'
import { AuthContext } from './AuthContext'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))
  const [error, setError] = useState(configError)
  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, currentUser => {
      setUser(currentUser)
      setLoading(false)
      setError(null)
    }, () => {
      setUser(null)
      setError('No pudimos validar tu sesión. Intentá nuevamente.')
      setLoading(false)
    })
  }, [])
  return <AuthContext.Provider value={{ user, loading, error }}>{children}</AuthContext.Provider>
}