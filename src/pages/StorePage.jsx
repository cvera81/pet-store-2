import { useState, useRef } from 'react'
import Navbar       from '../components/layout/Navbar'
import Footer       from '../components/layout/Footer'
import CategoryGrid from '../components/store/CategoryGrid'
import ProductGrid  from '../components/store/ProductGrid'
import CartDrawer   from '../components/store/CartDrawer'

export default function StorePage() {
  const [cartOpen, setCartOpen]   = useState(false)
  const [category, setCategory]   = useState(null)
  const productRef = useRef(null)

  const handleCategorySelect = (cat) => {
    setCategory(cat)
    productRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Hero */}
      <section className="hero" id="inicio">
        <div className="hero-bg-text" aria-hidden="true">PETS</div>
        <div className="hero-content">
          <p className="hero-eyebrow">Tienda premium de mascotas</p>
          <h1>Todo lo que<br /><em>tu mascota</em><br />necesita</h1>
          <p className="hero-sub">
            Alimento, juguetes, accesorios y más — con envío gratis en pedidos mayores a $500.
          </p>
          <div className="hero-cta">
            <a href="#productos" className="btn-primary">Ver productos</a>
            <a href="#categorias" className="btn-ghost">Explorar</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle"></div>
          <div className="hero-emoji-stack">
            <span className="emoji-float e1">🐶</span>
            <span className="emoji-float e2">🐱</span>
            <span className="emoji-float e3">🐰</span>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker-wrap">
        <div className="ticker">
          <span>🎉 Esta semana 20% OFF en alimentos premium — usa el código <strong>MASCOTA20</strong></span>
          <span>🚚 Envío gratis en pedidos mayores a $500</span>
          <span>⭐ Más de 10,000 clientes satisfechos</span>
          <span>🎉 Esta semana 20% OFF en alimentos premium — usa el código <strong>MASCOTA20</strong></span>
          <span>🚚 Envío gratis en pedidos mayores a $500</span>
          <span>⭐ Más de 10,000 clientes satisfechos</span>
        </div>
      </div>

      <CategoryGrid onSelect={handleCategorySelect} />

      <div ref={productRef}>
        <ProductGrid category={category} onCategoryChange={setCategory} />
      </div>

      {/* Contacto */}
      <section className="contacto" id="contacto">
        <div className="contacto-inner">
          <div className="contacto-info">
            <span className="section-label">Habla con nosotros</span>
            <h2>¿Tienes alguna pregunta?</h2>
            <p>Estamos aquí para ayudarte a encontrar lo mejor para tu mascota.</p>
            <div className="contact-details">
              <div className="contact-item">📧 hola@petshop.com</div>
              <div className="contact-item">📞 +52 55 1234 5678</div>
              <div className="contact-item">📍 Ciudad de México, MX</div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="text"  placeholder="Tu nombre"  required />
      <input type="email" placeholder="Tu correo"  required />
      <textarea placeholder="¿En qué podemos ayudarte?" rows={4} required />
      <button type="submit" className="btn-primary">Enviar mensaje</button>
      {sent && <p className="form-ok">✅ ¡Mensaje enviado! Te responderemos pronto.</p>}
    </form>
  )
}
