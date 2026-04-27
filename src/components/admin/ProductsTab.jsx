import { useState } from 'react'
import { useProducts, useAddProduct, useUpdateProduct, useDeleteProduct } from '../../hooks/useProducts'
import Modal from '../ui/Modal'
import ProductForm from './ProductForm'

export default function ProductsTab() {
  const { data: products, isLoading } = useProducts()
  const addProduct    = useAddProduct()
  const updateProduct = useUpdateProduct()
  const deleteProduct = useDeleteProduct()
  const [modal, setModal] = useState(null) // null | {mode:'add'} | {mode:'edit', product}

  const handleSave = async (data) => {
    if (modal?.mode === 'edit') {
      await updateProduct.mutateAsync({ id: modal.product.id, ...data })
    } else {
      await addProduct.mutateAsync(data)
    }
    setModal(null)
  }

  const handleDelete = async (product) => {
    if (!confirm(`¿Eliminar "${product.name}"?`)) return
    await deleteProduct.mutateAsync(product.id)
  }

  const isPending = addProduct.isPending || updateProduct.isPending

  return (
    <>
      <div className="admin-toolbar">
        <button className="btn-primary" onClick={() => setModal({ mode: 'add' })}>
          + Nuevo Producto
        </button>
      </div>

      {isLoading
        ? <div className="loading-products">Cargando productos...</div>
        : <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Descripción</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products?.map(p => (
                  <tr key={p.id}>
                    <td className="admin-emoji-cell">{p.emoji}</td>
                    <td>{p.name}</td>
                    <td><span className="admin-cat-badge">{p.category}</span></td>
                    <td className="admin-price">${p.price}</td>
                    <td className="admin-desc" title={p.description}>{p.description}</td>
                    <td className="admin-actions">
                      <button className="btn-edit"
                        onClick={() => setModal({ mode: 'edit', product: p })}>
                        Editar
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(p)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      }

      {modal && (
        <Modal
          title={modal.mode === 'edit' ? 'Editar Producto' : 'Nuevo Producto'}
          onClose={() => setModal(null)}
        >
          <ProductForm
            defaultValues={modal.product}
            onSubmit={handleSave}
            onCancel={() => setModal(null)}
            isSubmitting={isPending}
          />
        </Modal>
      )}
    </>
  )
}
