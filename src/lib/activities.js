import { supabase } from '../supabaseClient';

const TABLE = 'activities';

export async function fetchActivities() {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchFeatured(limit = 5) {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('featured', true)
    .order('date', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function createActivity(activity) {
  const { data, error } = await supabase
    .from(TABLE)
    .insert(activity)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateActivity(id, activity) {
  const { data, error } = await supabase
    .from(TABLE)
    .update(activity)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteActivity(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

export async function setFeatured(id, featured) {
  return updateActivity(id, { featured });
}

// Uploads a File to the public "activity-images" storage bucket and
// returns its public URL. Bucket must exist and allow public read
// (see README setup SQL).
export async function uploadActivityImage(file) {
  const ext = file.name.split('.').pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('activity-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('activity-images').getPublicUrl(path);
  return data.publicUrl;
}
