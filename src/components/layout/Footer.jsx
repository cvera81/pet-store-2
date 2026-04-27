export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="nav-logo">
            <span className="logo-mark">P</span>
            <span className="logo-text">etShop</span>
          </div>
          <p>La mejor tienda de mascotas online, con productos de calidad y envíos rápidos.</p>
        </div>
        <div className="footer-links">
          <h4>Navegación</h4>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#categorias">Categorías</a>
          <a href="#contacto">Contacto</a>
        </div>
        <div className="footer-contact">
          <h4>Contacto</h4>
          <p>📧 hola@petshop.com</p>
          <p>📞 +52 55 1234 5678</p>
          <p>📍 Ciudad de México, MX</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 PetShop 2.0 — Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
