import { useEffect, useState } from 'react'
import { CartContext } from './CartContext'
import { addProduct, changeQuantity, calculateTotal, calculateCount, restoreCart } from '../utils/cart'

const key = 'essenza-react-cart-v1'
export default function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return restoreCart(localStorage.getItem(key)) } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(cart)) } catch { /* keep cart in memory */ }
  }, [cart])

  const addToCart = (item, count) => setCart(previous => addProduct(previous, item, count))
  const updateQuantity = (id, count) => setCart(previous => changeQuantity(previous, id, count))
  const removeItem = id => setCart(previous => previous.filter(item => item.id !== id))
  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{
      cart, addToCart, updateQuantity, removeItem, clearCart,
      total: calculateTotal(cart), cartCount: calculateCount(cart),
    }}>
      {children}
    </CartContext.Provider>
  )
}