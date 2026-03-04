-- SQL Script for Supabase - Vestite a Tu Estilo

-- 1. Tablas de Categorías
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Tabla de Productos
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Tabla de Variantes (Talle/Color/Stock)
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  size TEXT, -- S, M, L, XL, etc.
  color TEXT,
  stock_quantity INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

-- Crear políticas de lectura pública (para que cualquiera pueda ver los productos)
CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON product_variants FOR SELECT USING (true);

-- Insertar datos de prueba (Categorías)
INSERT INTO categories (name) VALUES ('Vestidos'), ('Blusas'), ('Accesorios');

-- Insertar datos de prueba (Productos)
INSERT INTO products (slug, name, description, price, image_url) 
VALUES 
('vestido-luz-verano', 'Vestido "Luz de Verano"', 'Vestido ligero para el verano.', 2490, 'https://images.unsplash.com/photo-1515886657613-0c4071c53d02?auto=format&fit=crop&w=800&q=80'),
('blusa-seda-noche', 'Blusa Seda "Noche"', 'Blusa de seda elegante.', 1890, 'https://images.unsplash.com/photo-1539109132314-347f85417bd0?auto=format&fit=crop&w=800&q=80');
