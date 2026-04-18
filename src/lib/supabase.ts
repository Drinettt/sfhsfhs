import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Family {
  id: string;
  name: string;
  animal: string;
  color: string;
  members: string[];
  visited_countries: string[];
}

export interface CountryVisit {
  id: string;
  family_id: string;
  country_code: string;
  year: number | null;
  created_at: string;
}

export interface VisitPhoto {
  id: string;
  visit_id: string;
  photo_url: string;
  created_at: string;
}

export async function getPassword(): Promise<string | null> {
  const { data } = await supabase
    .from('app_config')
    .select('value')
    .eq('key', 'password')
    .maybeSingle();
  return data?.value ?? null;
}

export async function getFamilies(): Promise<Family[]> {
  const { data } = await supabase
    .from('families')
    .select('*')
    .order('created_at');
  return data ?? [];
}

export async function updateFamilyCountries(id: string, visited_countries: string[]): Promise<void> {
  await supabase
    .from('families')
    .update({ visited_countries })
    .eq('id', id);
}

export async function getCountryVisits(familyId: string): Promise<CountryVisit[]> {
  const { data } = await supabase
    .from('country_visits')
    .select('*')
    .eq('family_id', familyId);
  return data ?? [];
}

export async function getVisitPhotos(visitId: string): Promise<VisitPhoto[]> {
  const { data } = await supabase
    .from('visit_photos')
    .select('*')
    .eq('visit_id', visitId)
    .order('created_at');
  return data ?? [];
}

export async function deleteVisitPhoto(photoId: string): Promise<void> {
  const { data: photo } = await supabase
    .from('visit_photos')
    .select('photo_url')
    .eq('id', photoId)
    .maybeSingle();

  if (photo) {
    await supabase.storage
      .from('country-photos')
      .remove([photo.photo_url]);
  }

  await supabase
    .from('visit_photos')
    .delete()
    .eq('id', photoId);
}
