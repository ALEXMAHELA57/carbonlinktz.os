import { supabase } from '../supabaseClient';

const TABLE = 'campaigns';

export const todayLocal = () => new Date().toLocaleDateString('en-CA');

export function isActive(c) {
  const t = todayLocal();
  return c.start_date <= t && (!c.end_date || c.end_date >= t);
}

export async function fetchActiveCampaigns() {
  const t = todayLocal();
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .lte('start_date', t)
    .or(`end_date.is.null,end_date.gte.${t}`)
    .order('start_date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchCampaign(id) {
  const { data, error } = await supabase.from(TABLE).select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchAllCampaigns() {
  const { data, error } = await supabase.from(TABLE).select('*').order('start_date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createCampaign(payload) {
  const { data, error } = await supabase.from(TABLE).insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function updateCampaign(id, payload) {
  const { data, error } = await supabase.from(TABLE).update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCampaign(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

// Reuses the existing "activity-images" bucket.
export async function uploadCampaignImage(file) {
  const ext = file.name.split('.').pop();
  const path = `campaigns/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('activity-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('activity-images').getPublicUrl(path);
  return data.publicUrl;
}
