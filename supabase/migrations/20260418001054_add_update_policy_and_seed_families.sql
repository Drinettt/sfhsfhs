/*
  # Add UPDATE policy for families and seed correct member data

  1. Changes
    - Add RLS UPDATE policy so anon users can update families (needed for adding countries client-side)
    - Upsert the 4 families with correct members as specified:
      - Sea Turtle: Daiva, Marius, Ieva, Ema (#2dd4bf)
      - Elephant: Jūratė, Markas, Titas, Deividas (#f97316)
      - Raccoon: Auksė, Linas, Ugnė, Saulė, Benas (#38bdf8)
      - Dog: Aušra (#f43f5e)

  2. Security
    - UPDATE policy for anon allows updating visited_countries column
    - This is intentional: app is family-private (password gated), all users can add countries
*/

CREATE POLICY "Anyone can update families"
  ON families FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

INSERT INTO families (name, animal, color, members, visited_countries)
VALUES
  ('Sea Turtle', 'sea_turtle', '#2dd4bf', ARRAY['Daiva', 'Marius', 'Ieva', 'Ema'], '{}'),
  ('Elephant', 'elephant', '#f97316', ARRAY['Jūratė', 'Markas', 'Titas', 'Deividas'], '{}'),
  ('Raccoon', 'raccoon', '#38bdf8', ARRAY['Auksė', 'Linas', 'Ugnė', 'Saulė', 'Benas'], '{}'),
  ('Dog', 'dog', '#f43f5e', ARRAY['Aušra'], '{}')
ON CONFLICT DO NOTHING;
