import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic", "normal"],
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Vestite a Tu Estilo | Moda Femenina Exclusiva en Uruguay",
  description: "E-commerce profesional de moda femenina. Envíos a todo Uruguay. +500 clientas felices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-neutral-50 antialiased",
          playfair.variable,
          lato.variable
        )}
      >
        {/* Header Orquestado por Antigravity */}
        <header className="fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-b border-black/5 z-50">
          <nav className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
            <h1 className="text-xl tracking-widest font-serif font-bold">
              VESTITE <span className="text-amber-600">A TU ESTILO</span>
            </h1>
            <div className="hidden md:flex gap-10 text-[10px] uppercase font-bold tracking-widest text-neutral-500">
              <a href="#coleccion" className="hover:text-black transition-all">Novedades</a>
              <a href="#catalogo" className="hover:text-black transition-all">Catálogo</a>
              <a href="#contacto" className="hover:text-black transition-all">Contacto</a>
            </div>
          </nav>
        </header>

        <main className="pt-16">
          {children}
        </main>
        
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
