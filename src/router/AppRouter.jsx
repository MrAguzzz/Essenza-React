import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ItemListContainer from '../components/ItemListContainer'
import ItemDetailContainer from '../components/ItemDetailContainer'
import CartContainer from '../components/CartContainer'
import Checkout from '../components/Checkout'
import Login from '../components/Login'
import Register from '../components/Register'
import OrderConfirmation from '../components/OrderConfirmation'
import NotFound from '../components/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

export default function AppRouter() {
  return <BrowserRouter>
    <ScrollToTop />
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/catalogo" element={<ItemListContainer />} />
        <Route path="/category/:category" element={<ItemListContainer />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<CartContainer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:id" element={<OrderConfirmation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <footer className="footer"><p>© 2026 Essenza. Perfumería Online.</p></footer>
    <Toaster position="bottom-right" toastOptions={{ style: { color: '#292929', background: '#fff', border: '1px solid #E8DDD0' } }} />
  </BrowserRouter>
}