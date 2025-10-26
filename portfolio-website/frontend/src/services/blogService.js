import { supabase } from './supabaseClient';

export const getAllPosts = async () => {
  const { data, error } = await supabase.from('posts').select('*').order('createdAt', { ascending: false });
  if (error) throw error;
  return data;
};

export const getPostBySlug = async (slug) => {
  const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
  if (error) throw error;
  return data;
};