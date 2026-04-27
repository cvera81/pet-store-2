import { useCartStore, selectTotal } from '../../store/cartStore'

export default function CartDrawer({ open, onClose }) {
  const items = useCartStore(s => s.items)
  const remove = useCartStore(s => s.remove)
  const clear  = useCartStore(s => s.clear)
  const total  = useCartStore(selectTotal)

  if (!open) return null

  const handleCheckout = () => {
    if (items.length === 0) { alert('¡Tu carrito está vacío!'); return }
    alert(`✅ ¡Pedido confirmado por $${total}!\nTe enviaremos un correo con los detalles.`)
    clear()
    onClose()
  }

  return (
    <div className="cart-modal" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="cart-box">
        <div className="cart-header">
          <h3>Tu carrito</h3>
          <button className="close-icon" onClick={onClose}>✕</button>
        </div>
        <div className="cart-items">
          {items.length === 0
            ? <p className="cart-empty">Tu carrito está vacío.</p>
            : items.map(item => (
              <div key={item.id} className="cart-item">
                <span>{item.emoji} {item.name}</span>
                <span>x{item.qty}</span>
                <span>${item.price * item.qty}</span>
                <button className="remove-btn" onClick={() => remove(item.id)}>✕</button>
              </div>
            ))
          }
        </div>
        <div className="cart-footer">
          <div className="cart-total">Total <span>${total}</span></div>
          <button className="btn-primary full-width" onClick={handleCheckout}>
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  )
}
