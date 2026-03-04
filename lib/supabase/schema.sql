-- ESQUEMA PROFESIONAL VESTITE A TU ESTILO v1.0
-- Orquestado por Antigravity

-- 1. Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabla de Categorías
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Tabla de Productos (Mercadería)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(12,2) NOT NULL,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    metadata JSONB DEFAULT '{}'::jsonb, -- Para especificaciones técnicas de tela/corte
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Tabla de Variantes (Stock Real)
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    size TEXT NOT NULL, -- S, M, L, XL, etc.
    color TEXT NOT NULL,
    sku TEXT UNIQUE,
    stock INTEGER DEFAULT 0 CHECK (stock >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Seguridad de Nivel de Fila (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;

-- Políticas Públicas (Lectura)
CREATE POLICY "Public Access - Categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public Access - Products" ON products FOR SELECT USING (true);
CREATE POLICY "Public Access - Variants" ON product_variants FOR SELECT USING (true);

-- Políticas de Admin (Requiere Auth)
CREATE POLICY "Admin CRUD - Categories" ON categories ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin CRUD - Products" ON products ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin CRUD - Variants" ON product_variants ALL USING (auth.role() = 'authenticated');

-- 6. Seed Data Inicial (Moda Premium)
INSERT INTO categories (name, slug) VALUES 
('Vestidos', 'vestidos'),
('Blusas', 'blusas'),
('Pantalones', 'pantalones'),
('Accesorios', 'accesorios');
