import { supabase } from '../supabaseClient';

const TABLE = 'team_members';

export async function fetchTeam() {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data;
}

export async function createTeamMember(member) {
  const { data, error } = await supabase
    .from(TABLE)
    .insert(member)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTeamMember(id, member) {
  const { data, error } = await supabase
    .from(TABLE)
    .update(member)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTeamMember(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
}

// Uploads to the public "team-photos" bucket and returns its public URL.
export async function uploadTeamPhoto(file) {
  const ext = file.name.split('.').pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('team-photos')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('team-photos').getPublicUrl(path);
  return data.publicUrl;
}
