import { useProducts } from '../../hooks/useProducts'
import ProductCard from './ProductCard'

const FILTERS = [
  { label: 'Todos',  value: null     },
  { label: 'Perros', value: 'perros' },
  { label: 'Gatos',  value: 'gatos'  },
  { label: 'Aves',   value: 'aves'   },
  { label: 'Peces',  value: 'peces'  },
]

export default function ProductGrid({ category, onCategoryChange }) {
  const { data: products, isLoading } = useProducts(category)

  return (
    <section className="productos" id="productos">
      <div className="section-header">
        <span className="section-label">Selección</span>
        <h2>Nuestros Productos</h2>
      </div>
      <div className="filtros">
        {FILTERS.map(f => (
          <button
            key={f.label}
            className={`filtro ${category === f.value ? 'active' : ''}`}
            onClick={() => onCategoryChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {isLoading
        ? <div className="loading-products">Cargando productos...</div>
        : <div className="product-grid">
            {products?.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
      }
    </section>
  )
}
