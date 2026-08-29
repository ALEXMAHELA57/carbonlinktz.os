import { supabase } from '../supabaseClient';

const TABLE = 'site_settings';

export async function getSetting(key) {
  const { data, error } = await supabase
    .from(TABLE)
    .select('value')
    .eq('key', key)
    .maybeSingle();
  if (error) throw error;
  return data?.value ?? '';
}

export async function setSetting(key, value) {
  const { error } = await supabase.from(TABLE).upsert({ key, value });
  if (error) throw error;
}

// Reuses the existing "activity-images" bucket.
export async function uploadSiteImage(file) {
  const ext = file.name.split('.').pop();
  const path = `site/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('activity-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('activity-images').getPublicUrl(path);
  return data.publicUrl;
}
