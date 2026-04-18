/*
  # Swap visited countries between Elephant and Raccoon families

  1. Changes
    - Elephant (Dramblys) gets Raccoon's old countries: ['LTU']
    - Raccoon (Meškėnas) gets Elephant's old countries: ['USA','ISR','TUR','ESP','FRA','DNK','NOR','LVA','EST','FIN','BLY','UKR','EGY','POL','CZE','SVK','GBR','TUN','IRL','ITA','CHE','NLD','DEU','MCO','MLT','AUT','BEL','PRT','HUN','LTU']
*/

UPDATE families SET visited_countries = ARRAY['LTU']
WHERE animal = 'elephant';

UPDATE families SET visited_countries = ARRAY['USA','ISR','TUR','ESP','FRA','DNK','NOR','LVA','EST','FIN','BLY','UKR','EGY','POL','CZE','SVK','GBR','TUN','IRL','ITA','CHE','NLD','DEU','MCO','MLT','AUT','BEL','PRT','HUN','LTU']
WHERE animal = 'raccoon';
