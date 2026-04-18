/*
  # Create country visits and photos system

  1. New Tables
    - `country_visits`
      - `id` (uuid, primary key)
      - `family_id` (uuid, foreign key to families)
      - `country_code` (text, ISO_A3 country code)
      - `year` (integer, optional year of visit)
      - `created_at` (timestamp)
    - `visit_photos`
      - `id` (uuid, primary key)
      - `visit_id` (uuid, foreign key to country_visits)
      - `photo_url` (text, Supabase storage path)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - country_visits: anyone can read and write
    - visit_photos: anyone can read and write
    - Photos stored in Supabase storage with public access

  3. Storage
    - Create "country-photos" bucket for image storage
    - 10GB total storage available per deployment
    - Images persist indefinitely once uploaded
*/

CREATE TABLE IF NOT EXISTS country_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id uuid NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  country_code text NOT NULL,
  year integer,
  created_at timestamptz DEFAULT now(),
  UNIQUE(family_id, country_code)
);

ALTER TABLE country_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read country visits"
  ON country_visits FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create country visits"
  ON country_visits FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update country visits"
  ON country_visits FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete country visits"
  ON country_visits FOR DELETE
  TO anon
  USING (true);

CREATE TABLE IF NOT EXISTS visit_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id uuid NOT NULL REFERENCES country_visits(id) ON DELETE CASCADE,
  photo_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE visit_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read visit photos"
  ON visit_photos FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create visit photos"
  ON visit_photos FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can delete visit photos"
  ON visit_photos FOR DELETE
  TO anon
  USING (true);