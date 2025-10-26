import { supabase } from './supabaseClient';

export const submitContactForm = async (formData) => {
  const { data, error } = await supabase.from('messages').insert([formData]);
  if (error) throw error;
  return data;
};