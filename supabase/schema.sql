-- ============================================================
-- PetShop 2.0 — Supabase Schema
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- ============================================================

-- ── TABLA PRODUCTS ──────────────────────────────────────────
CREATE TABLE products (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text        NOT NULL,
  emoji       text        NOT NULL DEFAULT '🐾',
  category    text        NOT NULL CHECK (category IN ('perros','gatos','aves','peces')),
  price       numeric     NOT NULL CHECK (price > 0),
  description text,
  created_at  timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "lectura_publica" ON products
  FOR SELECT USING (true);

CREATE POLICY "escritura_admin" ON products
  FOR ALL USING (auth.role() = 'authenticated');

-- ── TABLA PROFILES ──────────────────────────────────────────
-- Se vincula automáticamente con auth.users via trigger
CREATE TABLE profiles (
  id         uuid        REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email      text        NOT NULL,
  role       text        NOT NULL DEFAULT 'admin',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "solo_autenticados" ON profiles
  FOR ALL USING (auth.role() = 'authenticated');

-- ── TRIGGER: auto-crear perfil al registrar usuario ─────────
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, email)
  VALUES (new.id, new.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ── DATOS DE PRUEBA ──────────────────────────────────────────
INSERT INTO products (name, emoji, category, price, description) VALUES
  ('Croquetas Premium',       '🥣', 'perros', 320,  'Alimento balanceado para perros adultos, rico en proteínas.'),
  ('Cama Ortopédica',         '🛏️', 'perros', 850,  'Cama suave y ergonómica para perros medianos y grandes.'),
  ('Pelota Interactiva',      '🎾', 'perros', 180,  'Juguete resistente para horas de diversión.'),
  ('Correa Retráctil',        '🔗', 'perros', 290,  'Correa extensible 5 m con bloqueo automático.'),
  ('Shampoo para Perro',      '🧴', 'perros', 150,  'Fórmula suave con aloe vera, ideal para piel sensible.'),
  ('Alimento para Gato',      '🐟', 'gatos',  280,  'Comida húmeda de atún y salmón para gatos adultos.'),
  ('Rascador Torre',          '🗼', 'gatos',  660,  'Torre de sisal con plataformas y juguetes colgantes.'),
  ('Arenero Cubierto',        '🏠', 'gatos',  420,  'Arenero con tapa y filtro de carbón para eliminar olores.'),
  ('Juguete Ratón',           '🐭', 'gatos',  95,   'Ratón de peluche con sonido interno, adorable para gatos.'),
  ('Semillas de Mijo',        '🌾', 'aves',   90,   'Mezcla de semillas nutritivas para canarios y periquitos.'),
  ('Jaula Espaciosa',         '🏡', 'aves',   780,  'Jaula metálica con bebedero, comedero y perchas incluidas.'),
  ('Juguete Colorido',        '🎨', 'aves',   110,  'Juguete de madera natural con campanas y espejos.'),
  ('Alimento Peces Tropicales','🦐', 'peces',  130,  'Hojuelas ricas en vitaminas para peces de agua dulce.'),
  ('Filtro Silencioso',       '💧', 'peces',  350,  'Filtro interno de bajo ruido, ideal para acuarios de 40–80 L.'),
  ('Decoración Acuario',      '🪸', 'peces',  220,  'Roca y coral artificial para decorar tu acuario.');

-- ============================================================
-- SETUP INICIAL
-- 1. Ir a Supabase → Authentication → Settings
--    → Desactivar "Enable email confirmations" (para desarrollo)
-- 2. Ir a Authentication → Users → Add user
--    Email: admin@petshop.com  |  Password: petshop2025
-- 3. Copiar URL y anon key de Settings → API
-- 4. Crear archivo .env con esos valores
-- ============================================================
