import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import ProductsTab from '../components/admin/ProductsTab'
import UsersTab    from '../components/admin/UsersTab'

const TABS = [
  { id: 'productos', label: 'Productos' },
  { id: 'usuarios',  label: 'Usuarios'  },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('productos')
  const user   = useAuthStore(s => s.user)
  const logout = useAuthStore(s => s.logout)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Barra superior */}
      <div className="admin-bar">
        <div className="admin-bar-left">
          <Link to="/" className="nav-logo">
            <span className="logo-mark">P</span>
            <span className="logo-text">etShop</span>
          </Link>
          <span className="admin-session">
            Sesión activa: <strong>{user?.email}</strong>
          </span>
        </div>
        <button className="btn-ghost btn-sm" onClick={logout}>
          Cerrar sesión
        </button>
      </div>

      {/* Contenido */}
      <div className="admin-content">
        <div className="section-header">
          <span className="section-label">Mantenimiento</span>
          <h2>Panel de Administración</h2>
        </div>

        <div className="admin-tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`admin-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'productos' && <ProductsTab />}
        {activeTab === 'usuarios'  && <UsersTab />}
      </div>
    </div>
  )
}
