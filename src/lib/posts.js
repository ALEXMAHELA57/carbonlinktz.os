import { supabase } from '../supabaseClient';

const TABLE = 'posts';

export async function fetchPosts(type) {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('type', type)
    .order('date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createPost(payload) {
  const { data, error } = await supabase.from(TABLE).insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function updatePost(id, payload) {
  const { data, error } = await supabase.from(TABLE).update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deletePost(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

// Reuses the existing "activity-images" bucket — no new bucket needed.
export async function uploadPostImage(file) {
  const ext = file.name.split('.').pop();
  const path = `posts/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('activity-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('activity-images').getPublicUrl(path);
  return data.publicUrl;
}
