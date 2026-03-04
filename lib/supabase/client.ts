import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Singleton de cliente con validación en tiempo de ejecución
export const supabase = (supabaseUrl && supabaseAnonKey) 
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

/**
 * Hook/Helper para asegurar que el cliente existe antes de llamar.
 * Evita el error "supabaseUrl is required" durante el build.
 */
export const getSupabase = () => {
    if (!supabase) {
        console.warn('⚠️ Supabase no está configurado. Usando modo de desarrollo (Mock Data).');
        return null;
    }
    return supabase;
};

// ============================================
// Tipado Estricto de Mercadería
// ============================================
export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    image_url: string;
    stock: number;
    is_active: boolean;
    category?: string;
    variants?: Variant[];
}

export interface Variant {
    id: string;
    size: string;
    color: string;
    stock: number;
}
