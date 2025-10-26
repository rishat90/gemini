import { supabase } from './supabaseClient';

export const getAllProjects = async () => {
  const { data, error } = await supabase.from('projects').select('*').order('createdAt', { ascending: false });
  if (error) throw error;
  return data;
};

export const getProjectBySlug = async (slug) => {
  const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single();
  if (error) throw error;
  return data;
};