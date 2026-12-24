import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, configError } from './config'

function requireAuth() {
  if (!auth) throw new Error(configError || 'No hay conexión con Firebase.')
  return auth
}

export const login = (email, password) => signInWithEmailAndPassword(requireAuth(), email, password)
export const register = (email, password) => createUserWithEmailAndPassword(requireAuth(), email, password)
export const logout = () => signOut(requireAuth())

const messages = {
  'auth/email-already-in-use': 'Ya existe una cuenta con este correo.',
  'auth/invalid-email': 'Ingresá un correo válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/invalid-credential': 'El correo o la contraseña no son correctos.',
  'auth/user-not-found': 'El correo o la contraseña no son correctos.',
  'auth/wrong-password': 'El correo o la contraseña no son correctos.',
  'auth/too-many-requests': 'Demasiados intentos. Volvé a intentar más tarde.',
  'auth/network-request-failed': 'No pudimos conectar. Revisá tu conexión a internet.',
  'auth/operation-not-allowed': 'El inicio de sesión por correo todavía no está habilitado.',
  'auth/unauthorized-domain': 'El dominio de la aplicación no está autorizado en Firebase.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada.',
}
export function authMessage(error) {
  return messages[error.code] || configError || 'No pudimos completar la operación. Intentá nuevamente.'
}