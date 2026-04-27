const CATEGORIES = [
  { emoji: '🐕', name: 'Perros', value: 'perros' },
  { emoji: '🐈', name: 'Gatos',  value: 'gatos'  },
  { emoji: '🦜', name: 'Aves',   value: 'aves'   },
  { emoji: '🐠', name: 'Peces',  value: 'peces'  },
]

export default function CategoryGrid({ onSelect }) {
  return (
    <section className="categorias" id="categorias">
      <div className="section-header">
        <span className="section-label">Explora</span>
        <h2>Categorías</h2>
      </div>
      <div className="cat-grid">
        {CATEGORIES.map(cat => (
          <div key={cat.value} className="cat-card" onClick={() => onSelect(cat.value)}>
            <div className="cat-icon">{cat.emoji}</div>
            <div className="cat-name">{cat.name}</div>
            <div className="cat-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  )
}
