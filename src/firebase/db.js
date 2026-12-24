import { collection, doc, getDoc, getDocs, query, where, runTransaction, serverTimestamp } from 'firebase/firestore/lite'
import { db, configError } from './config'
import { calculateTotal } from '../utils/cart'

function requireDb() {
  if (!db) throw new Error(configError || 'No hay conexión con Firebase.')
  return db
}

export async function getProducts(category) {
  const products = collection(requireDb(), 'products')
  const source = category ? query(products, where('category', '==', category)) : products
  const snapshot = await getDocs(source)
  return snapshot.docs.map(entry => ({ ...entry.data(), id: entry.id }))
}

export async function getProductDetail(id) {
  const snapshot = await getDoc(doc(requireDb(), 'products', id))
  return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null
}

export async function createOrder(user, buyer, cart) {
  if (!user || !cart.length) throw new Error('Iniciá sesión y agregá productos antes de comprar.')
  if (!buyer.name || !buyer.phone || !buyer.address) throw new Error('Completá todos los datos de entrega.')

  const database = requireDb()
  const orderRef = doc(collection(database, 'orders'))

  await runTransaction(database, async transaction => {
    const snapshots = await Promise.all(cart.map(item =>
      transaction.get(doc(database, 'products', item.id))
    ))
    const items = snapshots.map((snapshot, index) => {
      const item = cart[index]
      if (!snapshot.exists()) throw new Error(`${item.name} ya no está disponible.`)
      const product = snapshot.data()
      if (!Number.isInteger(item.count) || item.count < 1 || item.count > product.stock) {
        throw new Error(`No hay stock suficiente de ${product.name}. Revisá el carrito.`)
      }
      if (product.price !== item.price) {
        throw new Error(`El precio de ${product.name} cambió. Quitalo del carrito y agregalo nuevamente.`)
      }
      return {
        id: snapshot.id, name: product.name, brand: product.brand,
        price: product.price, count: item.count,
      }
    })
    transaction.set(orderRef, {
      user: { uid: user.uid, email: user.email },
      buyer, items, total: calculateTotal(items), currency: 'USD',
      createdAt: serverTimestamp(),
    })
  })
  return orderRef.id
}

export async function getOrder(id) {
  const snapshot = await getDoc(doc(requireDb(), 'orders', id))
  return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null
}