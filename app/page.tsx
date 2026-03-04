import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { getSupabase } from "@/lib/supabase/client";

// ============================================
// Tipos de Negocio
// ============================================
interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image_url: string;
  stock?: number;
  category_id?: string;
}

/**
 * Fetching de Datos (Heredado de la arquitectura Antigravity)
 */
async function getProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  
  if (!supabase) {
    return [
      {
        id: "1",
        slug: "vestido-luz-verano",
        name: "Vestido \"Luz de Verano\"",
        price: 2490,
        image_url: "https://images.unsplash.com/photo-1515886657613-0c4071c53d02?auto=format&fit=crop&w=800&q=80",
        stock: 12,
      },
      {
        id: "2",
        slug: "blusa-seda-noche",
        name: "Blusa Seda \"Noche\"",
        price: 1890,
        image_url: "https://images.unsplash.com/photo-1539109132314-347f85417bd0?auto=format&fit=crop&w=800&q=80",
        stock: 5,
      }
    ];
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }

  return data || [];
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section: Editorial Design */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80"
            alt="Hero Fashion editorial"
            fill
            className="object-cover brightness-75 scale-105"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-serif mb-4 italic leading-tight drop-shadow-2xl">
            Nueva Colección 2026
          </h2>
          <p className="text-xs md:text-sm font-light tracking-[0.4em] uppercase mb-12 opacity-80">
            Moda uruguaya con visión internacional
          </p>
          <a
            href="#catalogo"
            className="inline-block bg-white text-black px-14 py-5 text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-neutral-200 hover:scale-105"
          >
            Explorar Catálogo
          </a>
        </div>
      </section>

      {/* Catálogo Maestro */}
      <section id="catalogo" className="max-w-7xl mx-auto py-24 px-6 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-neutral-100 pb-12">
          <div>
            <h3 className="text-4xl font-serif italic mb-3 text-neutral-900">Nuestra Selección</h3>
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold">Piezas únicas de alta calidad</p>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-4 no-scrollbar">
            {["Todos", "Vestidos", "Blusas", "Accesorios"].map((cat, i) => (
              <button
                key={cat}
                className={`whitespace-nowrap text-[11px] uppercase font-bold tracking-[0.2em] transition-all ${
                  i === 0 ? "text-black border-b-2 border-black pb-1" : "text-neutral-300 hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product) => (
            <article key={product.id} className="group flex flex-col h-full">
              <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-6">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <a 
                  href={`/product/${product.slug}`}
                  className="absolute inset-0 z-10"
                  aria-label={`Ver ${product.name}`}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm text-black py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20 pointer-events-none">
                  Vista Rápida
                </div>
              </div>
              <div className="mt-auto space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-[12px] font-medium text-neutral-800 tracking-wider uppercase leading-tight">{product.name}</h4>
                  <p className="text-sm font-serif italic text-amber-700 whitespace-nowrap">
                    {formatCurrency(product.price)}
                  </p>
                </div>
                {product.stock && product.stock < 10 && (
                  <p className="text-[9px] uppercase font-bold text-red-500 tracking-widest animate-pulse">
                    Stock Crítico: {product.stock} u.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
          <div className="space-y-8">
            <h5 className="font-serif text-2xl italic">Vestite a Tu Estilo</h5>
            <p className="text-xs text-neutral-400 leading-relaxed font-light tracking-wide">
              Transformando la moda en Uruguay desde 2022. Calidad, diseño y trato personalizado para cada clienta.
            </p>
            <div className="flex gap-6">
                <a href="#" className="text-neutral-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">Instagram</a>
                <a href="#" className="text-neutral-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">TikTok</a>
            </div>
          </div>
          <div className="space-y-8">
            <h5 className="text-[10px] uppercase tracking-widest font-bold">Atención al Cliente</h5>
            <ul className="text-xs space-y-4 text-neutral-400 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Envíos DAC (24-48hs)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guía de Talles</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cambios y Devoluciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>
          <div className="space-y-8">
             <h5 className="text-[10px] uppercase tracking-widest font-bold">Nuestra Tienda</h5>
             <p className="text-xs text-neutral-400 font-light leading-relaxed">
               Envíos a todo el país desde Montevideo.<br />
               Asesoramiento personalizado vía WhatsApp.
             </p>
             <a href="https://wa.me/59898596138" target="_blank" className="inline-block bg-white text-black px-10 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all">
                Chatear con una Asesora
             </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/5 text-center">
            <p className="text-[10px] uppercase tracking-widest text-neutral-600">© 2026 Vestite a Tu Estilo. Diseñado en Uruguay por Antigravity.</p>
        </div>
      </footer>
    </div>
  );
}
