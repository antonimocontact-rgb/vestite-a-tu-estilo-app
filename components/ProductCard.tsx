import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 mb-4">
        <Image
          src={product.image_url || "https://images.unsplash.com/photo-1515886657613-0c4071c53d02?auto=format&fit=crop&w=800&q=80"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 bg-white px-2 py-1 text-[8px] font-bold uppercase tracking-widest">
          Nuevo
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm translate-y-full transition-transform duration-300 group-hover:translate-y-0 hidden md:block">
          <button className="w-full py-2 bg-[#1A1A1A] text-white text-[10px] uppercase font-bold tracking-widest hover:bg-[#C75B45] transition-colors">
            Ver Detalles
          </button>
        </div>
      </div>
      <div className="text-center">
        <h4 className="text-xs font-medium uppercase tracking-wider mb-1 opacity-80 group-hover:opacity-100 transition-opacity">
          {product.name}
        </h4>
        <p className="text-lg font-['Playfair_Display'] italic text-[#1A1A1A]">
          $ {product.price.toLocaleString('es-UY')}
        </p>
      </div>
    </Link>
  );
}
