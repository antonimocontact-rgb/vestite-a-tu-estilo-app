"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getSupabase } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/utils";
import { ShoppingBag, ChevronLeft, Truck, ShieldCheck, MessageCircle } from "lucide-react";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = getSupabase();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [imageLoaded, setImageLoaded] = useState(false);

  const sizes = ["XS", "S", "M", "L", "XL"];

  useEffect(() => {
    async function fetchProduct() {
      if (!params.slug) return;

      // Mock fallback si no hay supabase
      if (!supabase) {
        setProduct({
            name: params.slug === "vestido-luz-verano" ? "Vestido \"Luz de Verano\"" : "Prenda Exclusiva",
            price: 2490,
            description: "Esta es una pieza exclusiva de nuestra nueva colección. Confeccionada con telas premium para asegurar caída y frescura única.",
            image_url: "https://images.unsplash.com/photo-1515886657613-0c4071c53d02?auto=format&fit=crop&w=800&q=80",
            category: "Vestidos"
        });
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select("*, categories(name)")
        .eq("slug", params.slug)
        .single();

      if (!error && data) setProduct(data);
      setLoading(false);
    }
    fetchProduct();
  }, [params.slug, supabase]);

  const handleWhatsAppOrder = () => {
    const message = `Hola! Quiero comprar el producto: *${product.name}*\nTalle: *${selectedSize}*\nPrecio: *${formatCurrency(product.price)}*\n¿Tienen stock disponible?`;
    window.open(`https://wa.me/59898596138?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h1 className="font-serif text-2xl italic text-neutral-800">Producto no encontrado</h1>
        <button onClick={() => router.push("/")} className="text-xs uppercase font-bold tracking-widest underline text-neutral-500">Volver al inicio</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Top */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-neutral-400 hover:text-black transition-colors"
        >
            <ChevronLeft size={14} /> Volver
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Visual Side (Lado Izquierdo) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/4] bg-neutral-50 overflow-hidden group">
              <Image
                src={product.image_url || "/placeholder.jpg"}
                alt={product.name}
                fill
                className={`object-cover transition-all duration-1000 ${imageLoaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}
                onLoadingComplete={() => setImageLoaded(true)}
                priority
              />
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-neutral-50 animate-pulse" />
              )}
            </div>
          </div>

          {/* Info Side (Lado Derecho) */}
          <div className="lg:col-span-5 flex flex-col justify-center max-w-md">
            <header className="mb-10 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.4em] text-amber-700 font-bold">
                    {product.categories?.name || "Nueva Colección"}
                </p>
                <h1 className="text-4xl md:text-5xl font-serif italic text-neutral-900 leading-tight">
                    {product.name}
                </h1>
                <p className="text-2xl font-serif text-neutral-800">
                    {formatCurrency(product.price)}
                </p>
            </header>

            <div className="space-y-12">
                {/* Description */}
                <p className="text-sm text-neutral-500 leading-relaxed font-light">
                    {product.description}
                </p>

                {/* Size Selector */}
                <div className="space-y-6 border-t border-neutral-100 pt-8">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase font-bold tracking-widest">Seleccionar Talle</span>
                        <button className="text-[9px] uppercase font-bold tracking-widest text-neutral-400 underline underline-offset-4">Guía de talles</button>
                    </div>
                    <div className="flex gap-3">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`w-14 h-14 flex items-center justify-center text-[11px] font-bold transition-all border ${
                                    selectedSize === size
                                    ? "bg-black text-white border-black"
                                    : "bg-white text-neutral-400 border-neutral-200 hover:border-black hover:text-black"
                                }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                    <button
                        onClick={handleWhatsAppOrder}
                        className="w-full bg-black text-white py-6 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all flex items-center justify-center gap-3"
                    >
                        <MessageCircle size={18} />
                        Consultar por WhatsApp
                    </button>
                    <p className="text-center text-[9px] text-neutral-400 uppercase tracking-widest">Te respondemos en menos de 5 minutos</p>
                </div>

                {/* Benefits List */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-neutral-100">
                    <div className="flex items-start gap-3">
                        <Truck size={18} className="text-neutral-400 shrink-0" />
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold tracking-widest">Envío DAC</p>
                            <p className="text-[9px] text-neutral-400 uppercase tracking-tighter">Todo Uruguay 24-48hs</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <ShieldCheck size={18} className="text-neutral-400 shrink-0" />
                        <div className="space-y-1">
                            <p className="text-[10px] uppercase font-bold tracking-widest">Calidad Premium</p>
                            <p className="text-[9px] text-neutral-400 uppercase tracking-tighter">Cambios sin cargo</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
