import { supabase } from '../lib/supabase';

// --- LEADS ---
export const getLeads = async (userId) => {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('professional_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching leads:', error);
    return [];
  }
  return data;
};

// --- TICKETS ---
export const getTickets = async () => {
  const { data, error } = await supabase
    .from('tickets')
    .select('*')
    .eq('is_active', true);
    
  if (error) {
    console.error('Error fetching tickets:', error);
    return [];
  }
  return data;
};

// --- MATCHES (Profesionales) ---
export const getProfessionals = async (type) => {
  let query = supabase.from('profiles').select('*').eq('role', type);
  
  const { data, error } = await query;
  if (error) {
    console.error('Error fetching professionals:', error);
    return [];
  }
  return data;
};

// --- PERFIL DE USUARIO ---
export const getProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
    
  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
};

export const updateProfile = async (userId, updates) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);
    
  if (error) throw error;
  return data;
};
