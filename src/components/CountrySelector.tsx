import { useEffect, useRef, useState } from 'react';
import { ChevronDown, X, Search } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  flag: string;
}

const COUNTRIES: Country[] = [
  { code: 'LVA', name: 'Latvia', flag: '🇱🇻' },
  { code: 'EST', name: 'Estonia', flag: '🇪🇪' },
  { code: 'SWE', name: 'Sweden', flag: '🇸🇪' },
  { code: 'NOR', name: 'Norway', flag: '🇳🇴' },
  { code: 'POL', name: 'Poland', flag: '🇵🇱' },
  { code: 'DEU', name: 'Germany', flag: '🇩🇪' },
  { code: 'BEL', name: 'Belgium', flag: '🇧🇪' },
  { code: 'IRL', name: 'Ireland', flag: '🇮🇪' },
  { code: 'FIN', name: 'Finland', flag: '🇫🇮' },
  { code: 'GBR', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'TUR', name: 'Turkey', flag: '🇹🇷' },
  { code: 'EGY', name: 'Egypt', flag: '🇪🇬' },
  { code: 'ESP', name: 'Spain', flag: '🇪🇸' },
  { code: 'AFG', name: 'Afghanistan', flag: '🇦🇫' },
  { code: 'ALA', name: 'Åland Islands', flag: '🇦🇽' },
  { code: 'ALB', name: 'Albania', flag: '🇦🇱' },
  { code: 'DZA', name: 'Algeria', flag: '🇩🇿' },
  { code: 'ASM', name: 'American Samoa', flag: '🇦🇸' },
  { code: 'AND', name: 'Andorra', flag: '🇦🇩' },
  { code: 'AGO', name: 'Angola', flag: '🇦🇴' },
  { code: 'AIA', name: 'Anguilla', flag: '🇦🇮' },
  { code: 'ATA', name: 'Antarctica', flag: '🇦🇶' },
  { code: 'ATG', name: 'Antigua and Barbuda', flag: '🇦🇬' },
  { code: 'ARG', name: 'Argentina', flag: '🇦🇷' },
  { code: 'ARM', name: 'Armenia', flag: '🇦🇲' },
  { code: 'ABW', name: 'Aruba', flag: '🇦🇼' },
  { code: 'AUS', name: 'Australia', flag: '🇦🇺' },
  { code: 'AUT', name: 'Austria', flag: '🇦🇹' },
  { code: 'AZE', name: 'Azerbaijan', flag: '🇦🇿' },
  { code: 'BHS', name: 'Bahamas', flag: '🇧🇸' },
  { code: 'BHR', name: 'Bahrain', flag: '🇧🇭' },
  { code: 'BGD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'BRB', name: 'Barbados', flag: '🇧🇧' },
  { code: 'BLR', name: 'Belarus', flag: '🇧🇾' },
  { code: 'BIZ', name: 'Belize', flag: '🇧🇿' },
  { code: 'BEN', name: 'Benin', flag: '🇧🇯' },
  { code: 'BMU', name: 'Bermuda', flag: '🇧🇲' },
  { code: 'BTN', name: 'Bhutan', flag: '🇧🇹' },
  { code: 'BOL', name: 'Bolivia', flag: '🇧🇴' },
  { code: 'BIH', name: 'Bosnia and Herzegovina', flag: '🇧🇦' },
  { code: 'BWA', name: 'Botswana', flag: '🇧🇼' },
  { code: 'BVT', name: 'Bouvet Island', flag: '🇧🇻' },
  { code: 'BRA', name: 'Brazil', flag: '🇧🇷' },
  { code: 'BRN', name: 'British Indian Ocean Territory', flag: '🇮🇴' },
  { code: 'VGB', name: 'British Virgin Islands', flag: '🇻🇬' },
  { code: 'BRU', name: 'Brunei', flag: '🇧🇳' },
  { code: 'BGR', name: 'Bulgaria', flag: '🇧🇬' },
  { code: 'BFA', name: 'Burkina Faso', flag: '🇧🇫' },
  { code: 'BDI', name: 'Burundi', flag: '🇧🇮' },
  { code: 'KHM', name: 'Cambodia', flag: '🇰🇭' },
  { code: 'CMR', name: 'Cameroon', flag: '🇨🇲' },
  { code: 'CAN', name: 'Canada', flag: '🇨🇦' },
  { code: 'CPV', name: 'Cape Verde', flag: '🇨🇻' },
  { code: 'CYM', name: 'Cayman Islands', flag: '🇰🇾' },
  { code: 'CAF', name: 'Central African Republic', flag: '🇨🇫' },
  { code: 'TCD', name: 'Chad', flag: '🇹🇩' },
  { code: 'CHL', name: 'Chile', flag: '🇨🇱' },
  { code: 'CHN', name: 'China', flag: '🇨🇳' },
  { code: 'CXR', name: 'Christmas Island', flag: '🇨🇽' },
  { code: 'CCK', name: 'Cocos Islands', flag: '🇨🇨' },
  { code: 'COL', name: 'Colombia', flag: '🇨🇴' },
  { code: 'COM', name: 'Comoros', flag: '🇰🇲' },
  { code: 'COG', name: 'Congo', flag: '🇨🇬' },
  { code: 'COK', name: 'Cook Islands', flag: '🇨🇰' },
  { code: 'CRI', name: 'Costa Rica', flag: '🇨🇷' },
  { code: 'HRV', name: 'Croatia', flag: '🇭🇷' },
  { code: 'CUB', name: 'Cuba', flag: '🇨🇺' },
  { code: 'CYP', name: 'Cyprus', flag: '🇨🇾' },
  { code: 'CZE', name: 'Czech Republic', flag: '🇨🇿' },
  { code: 'COD', name: 'Democratic Republic of the Congo', flag: '🇨🇩' },
  { code: 'DNK', name: 'Denmark', flag: '🇩🇰' },
  { code: 'DJI', name: 'Djibouti', flag: '🇩🇯' },
  { code: 'DMA', name: 'Dominica', flag: '🇩🇲' },
  { code: 'DOM', name: 'Dominican Republic', flag: '🇩🇴' },
  { code: 'ECU', name: 'Ecuador', flag: '🇪🇨' },
  { code: 'SLV', name: 'El Salvador', flag: '🇸🇻' },
  { code: 'GNQ', name: 'Equatorial Guinea', flag: '🇬🇶' },
  { code: 'ERI', name: 'Eritrea', flag: '🇪🇷' },
  { code: 'ETH', name: 'Ethiopia', flag: '🇪🇹' },
  { code: 'FLK', name: 'Falkland Islands', flag: '🇫🇰' },
  { code: 'FRO', name: 'Faroe Islands', flag: '🇫🇴' },
  { code: 'FJI', name: 'Fiji', flag: '🇫🇯' },
  { code: 'FRA', name: 'France', flag: '🇫🇷' },
  { code: 'GUF', name: 'French Guiana', flag: '🇬🇫' },
  { code: 'PYF', name: 'French Polynesia', flag: '🇵🇫' },
  { code: 'ATF', name: 'French Southern Territories', flag: '🇹🇫' },
  { code: 'GAB', name: 'Gabon', flag: '🇬🇦' },
  { code: 'GMB', name: 'Gambia', flag: '🇬🇲' },
  { code: 'GEO', name: 'Georgia', flag: '🇬🇪' },
  { code: 'GHA', name: 'Ghana', flag: '🇬🇭' },
  { code: 'GIB', name: 'Gibraltar', flag: '🇬🇮' },
  { code: 'GRC', name: 'Greece', flag: '🇬🇷' },
  { code: 'GRL', name: 'Greenland', flag: '🇬🇱' },
  { code: 'GRD', name: 'Grenada', flag: '🇬🇩' },
  { code: 'GLP', name: 'Guadeloupe', flag: '🇬🇵' },
  { code: 'GUM', name: 'Guam', flag: '🇬🇺' },
  { code: 'GTM', name: 'Guatemala', flag: '🇬🇹' },
  { code: 'GGY', name: 'Guernsey', flag: '🇬🇬' },
  { code: 'GIN', name: 'Guinea', flag: '🇬🇳' },
  { code: 'GNB', name: 'Guinea-Bissau', flag: '🇬🇼' },
  { code: 'GUY', name: 'Guyana', flag: '🇬🇾' },
  { code: 'HTI', name: 'Haiti', flag: '🇭🇹' },
  { code: 'HMD', name: 'Heard Island and McDonald Islands', flag: '🇭🇲' },
  { code: 'HND', name: 'Honduras', flag: '🇭🇳' },
  { code: 'HKG', name: 'Hong Kong', flag: '🇭🇰' },
  { code: 'HUN', name: 'Hungary', flag: '🇭🇺' },
  { code: 'ISL', name: 'Iceland', flag: '🇮🇸' },
  { code: 'IND', name: 'India', flag: '🇮🇳' },
  { code: 'IDN', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'IRN', name: 'Iran', flag: '🇮🇷' },
  { code: 'IRQ', name: 'Iraq', flag: '🇮🇶' },
  { code: 'IMN', name: 'Isle of Man', flag: '🇮🇲' },
  { code: 'ISR', name: 'Israel', flag: '🇮🇱' },
  { code: 'ITA', name: 'Italy', flag: '🇮🇹' },
  { code: 'CIV', name: 'Ivory Coast', flag: '🇨🇮' },
  { code: 'JAM', name: 'Jamaica', flag: '🇯🇲' },
  { code: 'JPN', name: 'Japan', flag: '🇯🇵' },
  { code: 'JEY', name: 'Jersey', flag: '🇯🇪' },
  { code: 'JOR', name: 'Jordan', flag: '🇯🇴' },
  { code: 'KAZ', name: 'Kazakhstan', flag: '🇰🇿' },
  { code: 'KEN', name: 'Kenya', flag: '🇰🇪' },
  { code: 'KIR', name: 'Kiribati', flag: '🇰🇮' },
  { code: 'PRK', name: 'North Korea', flag: '🇰🇵' },
  { code: 'KOR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'KWT', name: 'Kuwait', flag: '🇰🇼' },
  { code: 'KGZ', name: 'Kyrgyzstan', flag: '🇰🇬' },
  { code: 'LAO', name: 'Laos', flag: '🇱🇦' },
  { code: 'LBN', name: 'Lebanon', flag: '🇱🇧' },
  { code: 'LSO', name: 'Lesotho', flag: '🇱🇸' },
  { code: 'LBR', name: 'Liberia', flag: '🇱🇷' },
  { code: 'LBY', name: 'Libya', flag: '🇱🇾' },
  { code: 'LIE', name: 'Liechtenstein', flag: '🇱🇮' },
  { code: 'LTU', name: 'Lithuania', flag: '🇱🇹' },
  { code: 'LUX', name: 'Luxembourg', flag: '🇱🇺' },
  { code: 'MAC', name: 'Macao', flag: '🇲🇴' },
  { code: 'MKD', name: 'North Macedonia', flag: '🇲🇰' },
  { code: 'MDG', name: 'Madagascar', flag: '🇲🇬' },
  { code: 'MWI', name: 'Malawi', flag: '🇲🇼' },
  { code: 'MYS', name: 'Malaysia', flag: '🇲🇾' },
  { code: 'MDV', name: 'Maldives', flag: '🇲🇻' },
  { code: 'MLI', name: 'Mali', flag: '🇲🇱' },
  { code: 'MLT', name: 'Malta', flag: '🇲🇹' },
  { code: 'MHL', name: 'Marshall Islands', flag: '🇲🇭' },
  { code: 'MTQ', name: 'Martinique', flag: '🇲🇶' },
  { code: 'MRT', name: 'Mauritania', flag: '🇲🇷' },
  { code: 'MUS', name: 'Mauritius', flag: '🇲🇺' },
  { code: 'MYT', name: 'Mayotte', flag: '🇾🇹' },
  { code: 'MEX', name: 'Mexico', flag: '🇲🇽' },
  { code: 'FSM', name: 'Micronesia', flag: '🇫🇲' },
  { code: 'MDA', name: 'Moldova', flag: '🇲🇩' },
  { code: 'MCO', name: 'Monaco', flag: '🇲🇨' },
  { code: 'MNG', name: 'Mongolia', flag: '🇲🇳' },
  { code: 'MNE', name: 'Montenegro', flag: '🇲🇪' },
  { code: 'MAR', name: 'Morocco', flag: '🇲🇦' },
  { code: 'MOZ', name: 'Mozambique', flag: '🇲🇿' },
  { code: 'MMR', name: 'Myanmar', flag: '🇲🇲' },
  { code: 'NAM', name: 'Namibia', flag: '🇳🇦' },
  { code: 'NRU', name: 'Nauru', flag: '🇳🇷' },
  { code: 'NPL', name: 'Nepal', flag: '🇳🇵' },
  { code: 'NLD', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'ANT', name: 'Netherlands Antilles', flag: '🇦🇼' },
  { code: 'NCL', name: 'New Caledonia', flag: '🇳🇨' },
  { code: 'NZL', name: 'New Zealand', flag: '🇳🇿' },
  { code: 'NIC', name: 'Nicaragua', flag: '🇳🇮' },
  { code: 'NER', name: 'Niger', flag: '🇳🇪' },
  { code: 'NGA', name: 'Nigeria', flag: '🇳🇬' },
  { code: 'NIU', name: 'Niue', flag: '🇳🇺' },
  { code: 'NFK', name: 'Norfolk Island', flag: '🇳🇫' },
  { code: 'MNP', name: 'Northern Mariana Islands', flag: '🇲🇵' },
  { code: 'OMN', name: 'Oman', flag: '🇴🇲' },
  { code: 'PAK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'PLW', name: 'Palau', flag: '🇵🇼' },
  { code: 'PSE', name: 'Palestine', flag: '🇵🇸' },
  { code: 'PAN', name: 'Panama', flag: '🇵🇦' },
  { code: 'PNG', name: 'Papua New Guinea', flag: '🇵🇬' },
  { code: 'PRY', name: 'Paraguay', flag: '🇵🇾' },
  { code: 'PER', name: 'Peru', flag: '🇵🇪' },
  { code: 'PHL', name: 'Philippines', flag: '🇵🇭' },
  { code: 'PCN', name: 'Pitcairn Islands', flag: '🇵🇳' },
  { code: 'PRT', name: 'Portugal', flag: '🇵🇹' },
  { code: 'PRI', name: 'Puerto Rico', flag: '🇵🇷' },
  { code: 'QAT', name: 'Qatar', flag: '🇶🇦' },
  { code: 'ROU', name: 'Romania', flag: '🇷🇴' },
  { code: 'RUS', name: 'Russia', flag: '🇷🇺' },
  { code: 'RWA', name: 'Rwanda', flag: '🇷🇼' },
  { code: 'REU', name: 'Réunion', flag: '🇷🇪' },
  { code: 'KNA', name: 'Saint Kitts and Nevis', flag: '🇰🇳' },
  { code: 'LCA', name: 'Saint Lucia', flag: '🇱🇨' },
  { code: 'MAF', name: 'Saint Martin', flag: '🇲🇫' },
  { code: 'SPM', name: 'Saint Pierre and Miquelon', flag: '🇵🇲' },
  { code: 'VCT', name: 'Saint Vincent and the Grenadines', flag: '🇻🇨' },
  { code: 'WSM', name: 'Samoa', flag: '🇼🇸' },
  { code: 'SMR', name: 'San Marino', flag: '🇸🇲' },
  { code: 'STP', name: 'São Tomé and Príncipe', flag: '🇸🇹' },
  { code: 'SAU', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'SEN', name: 'Senegal', flag: '🇸🇳' },
  { code: 'SRB', name: 'Serbia', flag: '🇷🇸' },
  { code: 'SYC', name: 'Seychelles', flag: '🇸🇨' },
  { code: 'SLE', name: 'Sierra Leone', flag: '🇸🇱' },
  { code: 'SGP', name: 'Singapore', flag: '🇸🇬' },
  { code: 'SXM', name: 'Sint Maarten', flag: '🇸🇽' },
  { code: 'SVK', name: 'Slovakia', flag: '🇸🇰' },
  { code: 'SVN', name: 'Slovenia', flag: '🇸🇮' },
  { code: 'SLB', name: 'Solomon Islands', flag: '🇸🇧' },
  { code: 'SOM', name: 'Somalia', flag: '🇸🇴' },
  { code: 'ZAF', name: 'South Africa', flag: '🇿🇦' },
  { code: 'SGS', name: 'South Georgia and the South Sandwich Islands', flag: '🇬🇸' },
  { code: 'SSD', name: 'South Sudan', flag: '🇸🇸' },
  { code: 'LKA', name: 'Sri Lanka', flag: '🇱🇰' },
  { code: 'SDN', name: 'Sudan', flag: '🇸🇩' },
  { code: 'SUR', name: 'Suriname', flag: '🇸🇷' },
  { code: 'SJM', name: 'Svalbard and Jan Mayen', flag: '🇸🇯' },
  { code: 'SWZ', name: 'Eswatini', flag: '🇸🇿' },
  { code: 'CHE', name: 'Switzerland', flag: '🇨🇭' },
  { code: 'SYR', name: 'Syria', flag: '🇸🇾' },
  { code: 'TWN', name: 'Taiwan', flag: '🇹🇼' },
  { code: 'TJK', name: 'Tajikistan', flag: '🇹🇯' },
  { code: 'TZA', name: 'Tanzania', flag: '🇹🇿' },
  { code: 'THA', name: 'Thailand', flag: '🇹🇭' },
  { code: 'TLS', name: 'Timor-Leste', flag: '🇹🇱' },
  { code: 'TGO', name: 'Togo', flag: '🇹🇬' },
  { code: 'TKL', name: 'Tokelau', flag: '🇹🇰' },
  { code: 'TON', name: 'Tonga', flag: '🇹🇴' },
  { code: 'TTO', name: 'Trinidad and Tobago', flag: '🇹🇹' },
  { code: 'TUN', name: 'Tunisia', flag: '🇹🇳' },
  { code: 'TKM', name: 'Turkmenistan', flag: '🇹🇲' },
  { code: 'TCA', name: 'Turks and Caicos Islands', flag: '🇹🇨' },
  { code: 'TUV', name: 'Tuvalu', flag: '🇹🇻' },
  { code: 'UGA', name: 'Uganda', flag: '🇺🇬' },
  { code: 'UKR', name: 'Ukraine', flag: '🇺🇦' },
  { code: 'ARE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'USA', name: 'United States', flag: '🇺🇸' },
  { code: 'URY', name: 'Uruguay', flag: '🇺🇾' },
  { code: 'UZB', name: 'Uzbekistan', flag: '🇺🇿' },
  { code: 'VUT', name: 'Vanuatu', flag: '🇻🇺' },
  { code: 'VAT', name: 'Vatican City', flag: '🇻🇦' },
  { code: 'VEN', name: 'Venezuela', flag: '🇻🇪' },
  { code: 'VNM', name: 'Vietnam', flag: '🇻🇳' },
  { code: 'VIR', name: 'Virgin Islands', flag: '🇻🇮' },
  { code: 'WLF', name: 'Wallis and Futuna', flag: '🇼🇫' },
  { code: 'ESH', name: 'Western Sahara', flag: '🇪🇭' },
  { code: 'YEM', name: 'Yemen', flag: '🇾🇪' },
  { code: 'ZMB', name: 'Zambia', flag: '🇿🇲' },
  { code: 'ZWE', name: 'Zimbabwe', flag: '🇿🇼' },
];

interface CountrySelectorProps {
  onSelect: (country: Country) => void;
  onClose: () => void;
  selectedCountries?: string[];
}

export default function CountrySelector({ onSelect, onClose, selectedCountries = [] }: CountrySelectorProps) {
  const [search, setSearch] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(COUNTRIES);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    const searchLower = search.toLowerCase();
    const filtered = COUNTRIES.filter(country =>
      country.name.toLowerCase().includes(searchLower) ||
      country.code.toLowerCase().includes(searchLower)
    );
    setFilteredCountries(filtered);
  }, [search]);

  const handleSelect = (country: Country) => {
    onSelect(country);
    setSearch('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a1428] border border-white/10 rounded-3xl shadow-2xl w-96 max-h-[600px] flex flex-col overflow-hidden">
        <div className="flex-shrink-0 p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-light text-lg tracking-wide">Pasirinkite šalį</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={20} className="text-white/60" />
            </button>
          </div>

          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Įveskite šalies pavadinimą..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all"
            />
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto"
        >
          <div className="p-2">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleSelect(country)}
                  disabled={selectedCountries.includes(country.code)}
                  className="w-full px-4 py-3 text-left flex items-center gap-3 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                >
                  <span className="text-2xl">{country.flag}</span>
                  <span className="text-white/80 flex-1">{country.name}</span>
                  <span className="text-xs text-white/40">{country.code}</span>
                </button>
              ))
            ) : (
              <div className="py-8 text-center text-white/40">
                Šalių nerasta
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
