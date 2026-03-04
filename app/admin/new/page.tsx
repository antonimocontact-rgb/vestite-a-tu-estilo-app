"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function NewProduct() {
  const supabase = getSupabase();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [slug, setSlug] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    setSlug(val.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!supabase) throw new Error("Supabase no está configurado");
      let imageUrl = null;
      // Inyectamos una función simple de upload temporal o alertamos
      if (file) {
        alert("Carga de imágenes desactivada en modo demo");
      }

      const { error } = await supabase.from("products").insert([
        {
          name,
          slug,
          description,
          price: parseFloat(price),
          image_url: imageUrl,
          is_active: true,
        },
      ]);

      if (error) throw error;
      router.push("/admin");
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] p-8 md:p-12">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12">
          <button 
            onClick={() => router.push("/admin")}
            className="text-[10px] uppercase font-bold tracking-widest text-[#585858] hover:text-black mb-6 flex items-center gap-2"
          >
            ← Volver al Dashboard
          </button>
          <h1 className="text-3xl font-['Playfair_Display'] italic mb-1">Nuevo Producto</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#585858]">Agregar artículo al catálogo</p>
        </header>

        <form onSubmit={handleSubmit} className="bg-white p-8 shadow-sm border border-zinc-100 space-y-8">
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-widest mb-2">Nombre del Producto</label>
            <input
              type="text"
              value={name}
              onChange={handleNameChange}
              placeholder="Ej: Vestido Gala Rojo"
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-black outline-none text-sm transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest mb-2">Precio ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="2490"
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-black outline-none text-sm transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest mb-2">Slug (URL)</label>
              <input
                type="text"
                value={slug}
                readOnly
                className="w-full px-4 py-3 bg-zinc-100 border border-zinc-200 text-zinc-500 text-xs transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-widest mb-2">Descripción</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 focus:border-black outline-none text-sm transition-all"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-widest mb-2">Imagen del Producto</label>
            <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-zinc-200 border-dashed hover:border-black transition-colors">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-zinc-300" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-[#585858]">
                  <label className="relative cursor-pointer bg-white font-bold text-black hover:underline focus-within:outline-none">
                    <span>Subir un archivo</span>
                    <input type="file" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  </label>
                  <p className="pl-1">o arrastrar y soltar</p>
                </div>
                <p className="text-[10px] text-zinc-400">PNG, JPG, GIF hasta 10MB</p>
                {file && <p className="text-[10px] text-[#C75B45] font-bold">Seleccionado: {file.name}</p>}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-[#1A1A1A] text-white text-xs uppercase font-bold tracking-widest hover:bg-[#C75B45] transition-all disabled:opacity-50"
          >
            {loading ? "Creando Producto..." : "Guardar Producto"}
          </button>
        </form>
      </div>
    </div>
  );
}
