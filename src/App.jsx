import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { useAuthStore } from './store/authStore'
import StorePage  from './pages/StorePage'
import LoginPage  from './pages/LoginPage'
import AdminPage  from './pages/AdminPage'

function RequireAuth({ children }) {
  const user    = useAuthStore(s => s.user)
  const loading = useAuthStore(s => s.loading)

  if (loading) return <div className="loading-screen">Cargando...</div>
  if (!user)   return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const setUser = useAuthStore(s => s.setUser)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [setUser])

  return (
    <Routes>
      <Route path="/"      element={<StorePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin" element={
        <RequireAuth>
          <AdminPage />
        </RequireAuth>
      } />
    </Routes>
  )
}
