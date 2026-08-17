import { supabase } from '../lib/supabase';

const isMock = !import.meta.env.VITE_SUPABASE_URL;

export const signUp = async (email, password, metadata = {}) => {
  if (isMock) {
    return { user: { email, user_metadata: metadata } };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
    },
  });
  if (error) throw error;
  return data;
};

export const signIn = async (email, password) => {
  if (isMock) {
    if (password === 'admin123') return { user: { email } };
    throw new Error('Credenciales inválidas. Usa la contraseña de prueba: admin123');
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) return null;
  return user;
};
