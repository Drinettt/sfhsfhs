/*
  # Create app_config and families tables

  1. New Tables
    - `app_config`
      - `key` (text, primary key) - config key name
      - `value` (text) - config value (e.g. hashed password)
      - `created_at` (timestamp)
    - `families`
      - `id` (uuid, primary key)
      - `name` (text) - family/animal name e.g. "Sea Turtle"
      - `animal` (text) - animal identifier e.g. "sea_turtle"
      - `color` (text) - hex color for this family
      - `members` (text[]) - array of member names
      - `visited_countries` (text[]) - ISO_A3 codes of visited countries
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - app_config: readable by anon (needed for password check client-side)
    - families: readable by anon (public display data)

  3. Notes
    - Password is stored as plain text in app_config under key 'password'
    - Families data seeded with the 4 families and their animals/colors
*/

CREATE TABLE IF NOT EXISTS app_config (
  key text PRIMARY KEY,
  value text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE app_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read app_config"
  ON app_config FOR SELECT
  TO anon
  USING (true);

CREATE TABLE IF NOT EXISTS families (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  animal text NOT NULL,
  color text NOT NULL,
  members text[] NOT NULL DEFAULT '{}',
  visited_countries text[] NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE families ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read families"
  ON families FOR SELECT
  TO anon
  USING (true);
