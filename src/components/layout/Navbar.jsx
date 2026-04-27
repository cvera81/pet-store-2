import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useCartStore, selectCount } from '../../store/cartStore'

export default function Navbar({ onCartOpen }) {
  const user  = useAuthStore(s => s.user)
  const count = useCartStore(selectCount)

  return (
    <header className="navbar">
      <Link to="/" className="nav-logo">
        <span className="logo-mark">P</span>
        <span className="logo-text">etShop</span>
      </Link>
      <nav className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#productos">Productos</a>
        <a href="#categorias">Categorías</a>
        <a href="#contacto">Contacto</a>
        <Link to={user ? '/admin' : '/login'}>⚙ Admin</Link>
      </nav>
      <button className="cart-btn" onClick={onCartOpen}>
        <span className="cart-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </span>
        <span className="cart-label">Carrito</span>
        <span className="cart-badge">{count}</span>
      </button>
    </header>
  )
}
