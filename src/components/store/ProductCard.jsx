import { useCartStore } from '../../store/cartStore'

export default function ProductCard({ product }) {
  const add = useCartStore(s => s.add)

  return (
    <div className="product-card">
      <div className="product-img">{product.emoji}</div>
      <div className="product-info">
        <div className="category-tag">{product.category}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <span className="price">${product.price}</span>
          <button className="add-btn" onClick={() => add(product)}>+ Agregar</button>
        </div>
      </div>
    </div>
  )
}
