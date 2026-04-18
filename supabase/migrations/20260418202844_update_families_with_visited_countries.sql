/*
  # Update families with visited countries
  
  1. Changes
    - Update each family with their visited countries
    - Sea Turtle (Juros vezlys): Norvegija, Švedija, Latvija, Ispanija, Italija, Lenkija, Japonija, Suomija, Vokietija, Prancūzija, Čekija, Kroatija, Slovakija, Vengrija, Slovėnija, Austrija, UK, Egiptas, Monakas, Estija, Lietuva
    - Elephant (Meskenas): JAV, Izraelis, Turkija, Ispanija, Prancuzija, Danija, Norvegija, Latvija, Estija, Suomija, Baltarusija, Ukraina, Egiptas, Lenkija, Čekija, Slovakija, UK, Tunisas, Airija, Italija, Sveicarija, Olandija, Vokietija, Monakas, Malta, Austrija, Belgija, Portugalija, Vengrija, Lietuva
    - Raccoon: Lietuva
    - Dog: Lietuva
  
  2. Country Codes Mapping
    - Norvegija: NOR
    - Švedija: SWE
    - Latvija: LVA
    - Ispanija: ESP
    - Italija: ITA
    - Lenkija: POL
    - Japonija: JPN
    - Suomija: FIN
    - Vokietija: DEU
    - Prancūzija: FRA
    - Čekija: CZE
    - Kroatija: HRV
    - Slovakija: SVK
    - Vengrija: HUN
    - Slovėnija: SVN
    - Austrija: AUT
    - UK (Jungtinė Karalystė): GBR
    - Egiptas: EGY
    - Monakas: MCO
    - Estija: EST
    - Lietuva: LTU
    - JAV (Jungtines Amerikos Valstijos): USA
    - Izraelis: ISR
    - Turkija: TUR
    - Danija: DNK
    - Baltarusija: BLY
    - Ukraina: UKR
    - Tunisas: TUN
    - Airija: IRL
    - Sveicarija: CHE
    - Olandija: NLD
    - Malta: MLT
    - Belgija: BEL
    - Portugalija: PRT
*/

UPDATE families SET visited_countries = ARRAY['NOR', 'SWE', 'LVA', 'ESP', 'ITA', 'POL', 'JPN', 'FIN', 'DEU', 'FRA', 'CZE', 'HRV', 'SVK', 'HUN', 'SVN', 'AUT', 'GBR', 'EGY', 'MCO', 'EST', 'LTU']
WHERE name = 'Sea Turtle';

UPDATE families SET visited_countries = ARRAY['USA', 'ISR', 'TUR', 'ESP', 'FRA', 'DNK', 'NOR', 'LVA', 'EST', 'FIN', 'BLY', 'UKR', 'EGY', 'POL', 'CZE', 'SVK', 'GBR', 'TUN', 'IRL', 'ITA', 'CHE', 'NLD', 'DEU', 'MCO', 'MLT', 'AUT', 'BEL', 'PRT', 'HUN', 'LTU']
WHERE name = 'Elephant';

UPDATE families SET visited_countries = ARRAY['LTU']
WHERE name = 'Raccoon';

UPDATE families SET visited_countries = ARRAY['LTU']
WHERE name = 'Dog';