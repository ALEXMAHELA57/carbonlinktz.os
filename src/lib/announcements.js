import { supabase } from '../supabaseClient';

// Local calendar date as YYYY-MM-DD (avoids UTC off-by-one around midnight).
export function todayLocal() {
  return new Date().toLocaleDateString('en-CA');
}

// Announcements that have started and have not yet ended.
export async function fetchActiveAnnouncements() {
  const today = todayLocal();
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('type', 'announcement')
    .lte('date', today)
    .or(`end_date.is.null,end_date.gte.${today}`)
    .order('date', { ascending: false });
  if (error) throw error;
  return data;
}
