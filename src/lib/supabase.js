import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xyzcompany.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'public-anon-key';

if (supabaseUrl === 'https://xyzcompany.supabase.co') {
  console.warn('⚠️ Faltan las variables de entorno de Supabase en .env.local. Usando valores de prueba (el backend fallará).');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
