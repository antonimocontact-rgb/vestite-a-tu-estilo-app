"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, Package, Eye, EyeOff, LayoutDashboard, LogOut, Edit3 } from "lucide-react";

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = getSupabase();

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) {
        // En modo demo cargamos mock data
        setProducts([
            { id: "1", name: "Vestido Gala Noche", category: { name: "Vestidos" }, price: 2500, is_active: true, image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80" },
            { id: "2", name: "Blusa Seda Rosa", category: { name: "Blusas" }, price: 1200, is_active: true, image_url: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?auto=format&fit=crop&w=500&q=80" }
        ]);
        setLoading(false);
        return;
      }
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) router.push("/admin/login");
      else fetchProducts();
    };
    checkUser();
  }, [router, supabase]);

  const fetchProducts = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("products")
      .select("*, category:categories(name)")
      .order("created_at", { ascending: false });

    if (!error && data) setProducts(data);
    setLoading(false);
  };

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    if (!supabase) return;
    await supabase.from("products").update({ is_active: !currentStatus }).eq("id", id);
    fetchProducts();
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 font-serif italic text-neutral-400">
        Iniciando Centro de Control Antigravity...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex">
      
      {/* Sidebar Admin */}
      <aside className="w-72 bg-white border-r border-neutral-200 hidden lg:flex flex-col">
        <div className="p-10 border-b border-neutral-100">
            <h1 className="font-serif text-2xl italic font-bold tracking-tight text-neutral-900">Vestite Admin</h1>
            <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-amber-700 mt-1">Orquestado por Antigravity</p>
        </div>
        <nav className="flex-1 p-6 space-y-3 mt-4">
            <button className="w-full flex items-center gap-4 px-5 py-4 bg-neutral-900 text-white rounded-xl text-[11px] font-bold uppercase tracking-widest shadow-xl shadow-black/10">
                <LayoutDashboard size={18} /> Dashboard
            </button>
            <button onClick={() => router.push("/admin/new")} className="w-full flex items-center gap-4 px-5 py-4 text-neutral-400 hover:bg-neutral-50 hover:text-black rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all">
                <Package size={18} /> Mercadería
            </button>
        </nav>
        <div className="p-6 border-t border-neutral-100">
            <button 
                onClick={async () => {
                    await supabase?.auth.signOut();
                    router.push("/admin/login");
                }}
                className="w-full flex items-center gap-4 px-5 py-4 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all"
            >
                <LogOut size={18} /> Cerrar Sesión
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-16 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
            <div>
                <h2 className="text-4xl font-serif italic text-neutral-900 leading-tight">Control de Inventario</h2>
                <p className="text-xs text-neutral-400 uppercase tracking-[0.2em] font-bold mt-2">Visibilidad de stock y productos en tiempo real</p>
            </div>
            <button 
                onClick={() => router.push("/admin/new")}
                className="bg-black text-white px-10 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-amber-700 transition-all shadow-2xl shadow-black/10"
            >
                <Plus size={18} /> Agregar Mercadería
            </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-10 border border-neutral-200 rounded-3xl shadow-sm">
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest mb-3">Piezas en Catálogo</p>
                <p className="text-5xl font-serif italic text-neutral-900">{products.length}</p>
            </div>
            <div className="bg-white p-10 border border-neutral-200 rounded-3xl shadow-sm">
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest mb-3">Activos en Web</p>
                <p className="text-5xl font-serif italic text-green-600">{products.filter(p => p.is_active).length}</p>
            </div>
            <div className="bg-white p-10 border border-neutral-200 rounded-3xl shadow-sm">
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest mb-3">Valor de Catálogo</p>
                <p className="text-5xl font-serif italic text-amber-700">
                    {formatCurrency(products.reduce((acc, p) => acc + (p.price || 0), 0))}
                </p>
            </div>
        </div>

        {/* Table View */}
        <div className="bg-white border border-neutral-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                <tr className="bg-neutral-50/50 border-b border-neutral-100">
                    <th className="px-10 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 font-bold">Producto</th>
                    <th className="px-10 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 font-bold">Categoría</th>
                    <th className="px-10 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 font-bold">Precio</th>
                    <th className="px-10 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 font-bold">Estado Web</th>
                    <th className="px-10 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 font-bold text-right">Gestión</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                {products.map((product) => (
                    <tr key={product.id} className="hover:bg-neutral-50/30 transition-colors group">
                    <td className="px-10 py-6">
                        <div className="flex items-center gap-6">
                        <div className="relative w-14 h-20 bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200 shadow-sm shrink-0">
                            <Image
                                src={product.image_url || "/placeholder.jpg"}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <p className="text-[13px] font-bold text-neutral-900 uppercase tracking-wider">{product.name}</p>
                            <p className="text-[10px] text-neutral-400 font-medium mt-1 uppercase tracking-tighter">SKU: {product.slug?.substring(0, 8)}</p>
                        </div>
                        </div>
                    </td>
                    <td className="px-10 py-6">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-full border border-neutral-200">
                            {product.category?.name || "Sin Categoría"}
                        </span>
                    </td>
                    <td className="px-10 py-6">
                        <p className="text-lg font-serif italic text-neutral-900">{formatCurrency(product.price)}</p>
                    </td>
                    <td className="px-10 py-6">
                        <button 
                            onClick={() => toggleStatus(product.id, product.is_active)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all border ${
                            product.is_active 
                                ? "bg-green-50 text-green-700 border-green-100 hover:bg-green-100" 
                                : "bg-neutral-100 text-neutral-400 border-neutral-200 hover:bg-neutral-200"
                            }`}
                        >
                            {product.is_active ? <Eye size={12} /> : <EyeOff size={12} />}
                            {product.is_active ? "Visible" : "Oculto"}
                        </button>
                    </td>
                    <td className="px-10 py-6 text-right">
                        <div className="flex justify-end gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-3 text-neutral-400 hover:text-black hover:bg-neutral-100 rounded-xl transition-all border border-transparent hover:border-neutral-200">
                                <Edit3 size={18} />
                            </button>
                            <button className="p-3 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100">
                                <LogOut size={18} className="rotate-90" />
                            </button>
                        </div>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
          {products.length === 0 && (
            <div className="p-20 text-center text-neutral-400 font-serif italic">
                Aún no hay mercadería registrada en el sistema.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
