/*
  # Add SELECT policy for app_config table
  
  Allow public read access to app_config table for password retrieval
*/

CREATE POLICY "Allow public read access to app_config"
  ON app_config
  FOR SELECT
  USING (true);