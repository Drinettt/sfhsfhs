/*
  # Update Elephant with initial countries

  Adds these countries to Elephant's visited_countries:
  - Latvia (LVA)
  - Estonia (EST)
  - Sweden (SWE)
  - Norway (NOR)
  - Poland (POL)
  - Germany (DEU)
  - Belgium (BEL)
  - Ireland (IRL)
  - Finland (FIN)
  - England/United Kingdom (GBR)
  - Turkey (TUR)
  - Egypt (EGY)
  - Spain (ESP)
*/

UPDATE families
SET visited_countries = ARRAY['LVA', 'EST', 'SWE', 'NOR', 'POL', 'DEU', 'BEL', 'IRL', 'FIN', 'GBR', 'TUR', 'EGY', 'ESP']
WHERE animal = 'elephant';