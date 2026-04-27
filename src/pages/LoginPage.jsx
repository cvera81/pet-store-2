import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '../store/authStore'

export default function LoginPage() {
  const { register, handleSubmit } = useForm()
  const login    = useAuthStore(s => s.login)
  const navigate = useNavigate()
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async ({ email, password }) => {
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      navigate('/admin')
    } catch {
      setError('Email o contraseña incorrectos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-brand">
          <Link to="/" className="nav-logo" style={{ justifyContent: 'center', textDecoration: 'none' }}>
            <span className="logo-mark">P</span>
            <span className="logo-text">etShop</span>
          </Link>
          <p className="login-subtitle">Acceso Administrativo</p>
        </div>
        <form className="product-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-row">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@petshop.com"
              autoComplete="email"
              required
              {...register('email')}
            />
          </div>
          <div className="form-row">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              {...register('password')}
            />
          </div>
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="btn-primary full-width" disabled={loading}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  )
}
