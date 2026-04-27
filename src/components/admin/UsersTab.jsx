import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useProfiles, useCreateUser, useDeleteProfile } from '../../hooks/useProfiles'
import { useAuthStore } from '../../store/authStore'
import Modal from '../ui/Modal'

function UserForm({ onSubmit, onCancel, isSubmitting, error }) {
  const { register, handleSubmit, formState: { errors } } = useForm()

  return (
    <form className="product-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-row">
        <label>Email</label>
        <input
          type="email"
          {...register('email', { required: true })}
          placeholder="nuevo@petshop.com"
        />
        {errors.email && <span className="field-error">Email requerido</span>}
      </div>
      <div className="form-row">
        <label>Contraseña</label>
        <input
          type="password"
          {...register('password', { required: true, minLength: 6 })}
          placeholder="mínimo 6 caracteres"
        />
        {errors.password && <span className="field-error">Mínimo 6 caracteres</span>}
      </div>
      {error && <p className="login-error">{error}</p>}
      <div className="modal-actions">
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Creando...' : 'Crear Usuario'}
        </button>
      </div>
    </form>
  )
}

export default function UsersTab() {
  const { data: profiles, isLoading } = useProfiles()
  const createUser   = useCreateUser()
  const deleteProfile = useDeleteProfile()
  const currentUser  = useAuthStore(s => s.user)
  const [showModal, setShowModal]   = useState(false)
  const [createError, setCreateError] = useState('')

  const handleCreate = async ({ email, password }) => {
    setCreateError('')
    try {
      await createUser.mutateAsync({ email, password })
      setShowModal(false)
    } catch (e) {
      setCreateError(e.message || 'Error al crear usuario.')
    }
  }

  const handleDelete = async (profile) => {
    if (!confirm(`¿Eliminar acceso de "${profile.email}"?`)) return
    await deleteProfile.mutateAsync(profile.id)
  }

  return (
    <>
      <div className="admin-toolbar">
        <button className="btn-primary" onClick={() => { setCreateError(''); setShowModal(true) }}>
          + Nuevo Usuario
        </button>
        <p className="info-banner">
          💡 El nuevo usuario recibirá un email de confirmación antes de poder iniciar sesión.
          Puedes desactivar esta validación en <strong>Supabase → Authentication → Settings</strong>.
        </p>
      </div>

      {isLoading
        ? <div className="loading-products">Cargando usuarios...</div>
        : <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Creado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {profiles?.map(p => {
                  const isMe = p.id === currentUser?.id
                  return (
                    <tr key={p.id}>
                      <td>
                        {p.email}
                        {isMe && <span className="you-badge"> (tú)</span>}
                      </td>
                      <td><span className="admin-cat-badge">{p.role}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {new Date(p.created_at).toLocaleDateString('es-MX')}
                      </td>
                      <td className="admin-actions">
                        {!isMe
                          ? <button className="btn-delete" onClick={() => handleDelete(p)}>
                              Eliminar
                            </button>
                          : <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>—</span>
                        }
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
      }

      {showModal && (
        <Modal title="Nuevo Usuario" onClose={() => setShowModal(false)}>
          <UserForm
            onSubmit={handleCreate}
            onCancel={() => setShowModal(false)}
            isSubmitting={createUser.isPending}
            error={createError}
          />
        </Modal>
      )}
    </>
  )
}
