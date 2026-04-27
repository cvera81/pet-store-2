import { useEffect } from 'react'

export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="product-modal" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="product-modal-box">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close-icon" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
