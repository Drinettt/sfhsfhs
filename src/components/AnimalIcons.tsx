import type { Family } from '../lib/supabase';

interface AnimalIconsProps {
  families: Family[];
  selectedFamilies: Set<string>;
  onToggle: (id: string) => void;
  onFamilyClick?: (familyId: string) => void;
}

export function AnimalSvg({ animal, color, size = 28 }: { animal: string; color: string; size?: number }) {
  const id = `${animal}_${Math.random().toString(36).slice(2, 7)}`;
  switch (animal) {
    case 'sea_turtle': {
      const shellGrad = `tshell_${id}`;
      const skinGrad = `tskin_${id}`;
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id={shellGrad} cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#d4e870" />
              <stop offset="35%" stopColor={color} />
              <stop offset="100%" stopColor="#1e3a08" />
            </radialGradient>
            <radialGradient id={skinGrad} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#90c840" />
              <stop offset="100%" stopColor="#2a5010" />
            </radialGradient>
          </defs>
          <ellipse cx="26" cy="56" rx="10" ry="4.5" fill={`url(#${skinGrad})`} transform="rotate(-25 26 56)" opacity="0.9"/>
          <ellipse cx="54" cy="56" rx="10" ry="4.5" fill={`url(#${skinGrad})`} transform="rotate(25 54 56)" opacity="0.9"/>
          <ellipse cx="16" cy="36" rx="13" ry="5" fill={`url(#${skinGrad})`} transform="rotate(-20 16 36)" opacity="0.95"/>
          <ellipse cx="64" cy="36" rx="13" ry="5" fill={`url(#${skinGrad})`} transform="rotate(20 64 36)" opacity="0.95"/>
          <ellipse cx="40" cy="43" rx="20" ry="17" fill={`url(#${shellGrad})`} />
          <path d="M40 28 L31 36 L27 44 L31 52 L40 56 L49 52 L53 44 L49 36 Z" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5"/>
          <path d="M27 36 L20 40 L20 48 L27 52" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.2"/>
          <path d="M53 36 L60 40 L60 48 L53 52" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.2"/>
          <path d="M31 28 L24 32" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1"/>
          <path d="M49 28 L56 32" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1"/>
          <ellipse cx="37" cy="37" rx="8" ry="5" fill="rgba(255,255,255,0.2)" transform="rotate(-12 37 37)"/>
          <ellipse cx="40" cy="29" rx="5.5" ry="4.5" fill={`url(#${skinGrad})`} />
          <ellipse cx="40" cy="21" rx="8" ry="7" fill={`url(#${skinGrad})`} />
          <path d="M34 17 Q40 15 46 17" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1.2"/>
          <circle cx="36" cy="19" r="2.5" fill="#180f00"/>
          <circle cx="44" cy="19" r="2.5" fill="#180f00"/>
          <circle cx="37" cy="18" r="1" fill="rgba(255,255,255,0.9)"/>
          <circle cx="45" cy="18" r="1" fill="rgba(255,255,255,0.9)"/>
          <circle cx="38" cy="22" r="0.8" fill="rgba(0,0,0,0.45)"/>
          <circle cx="42" cy="22" r="0.8" fill="rgba(0,0,0,0.45)"/>
          <path d="M37 59 Q38.5 65 40 68 Q41.5 65 43 59" fill={`url(#${skinGrad})`} />
        </svg>
      );
    }

    case 'elephant': {
      const skinGrad = `eskin_${id}`;
      const earGrad = `eear_${id}`;
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id={skinGrad} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#c8b8a8" />
              <stop offset="55%" stopColor={color} />
              <stop offset="100%" stopColor="#4a3828" />
            </radialGradient>
            <radialGradient id={earGrad} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#d8a888" />
              <stop offset="70%" stopColor="#a87858" />
              <stop offset="100%" stopColor="#684838" />
            </radialGradient>
          </defs>
          <rect x="22" y="56" width="10" height="16" rx="5" fill={`url(#${skinGrad})`}/>
          <rect x="34" y="58" width="10" height="14" rx="5" fill={`url(#${skinGrad})`}/>
          <rect x="46" y="58" width="10" height="14" rx="5" fill={`url(#${skinGrad})`}/>
          <ellipse cx="43" cy="51" rx="24" ry="17" fill={`url(#${skinGrad})`} />
          <ellipse cx="39" cy="43" rx="13" ry="7" fill="rgba(255,255,255,0.1)" transform="rotate(-8 39 43)"/>
          <ellipse cx="20" cy="31" rx="14" ry="16" fill={`url(#${earGrad})`} />
          <ellipse cx="21" cy="32" rx="9" ry="11" fill="rgba(180,90,70,0.3)" />
          <ellipse cx="33" cy="30" rx="18" ry="17" fill={`url(#${skinGrad})`} />
          <path d="M22 43 Q14 50 11 57 Q12 62 16 59 Q19 52 24 45" fill="#f0e0b0" stroke="#d0c080" strokeWidth="0.5"/>
          <path d="M24 42 Q16 52 15 62 Q14 67 18 68" stroke={`url(#${skinGrad})`} strokeWidth="8" strokeLinecap="round" fill="none"/>
          <path d="M18 68 Q15 72 19 73" stroke={`url(#${skinGrad})`} strokeWidth="6" strokeLinecap="round" fill="none"/>
          <path d="M20 49 Q17 51 17 54" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M18 55 Q15 57 16 60" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <circle cx="36" cy="25" r="3.5" fill="#120e00"/>
          <circle cx="37" cy="24" r="1.4" fill="rgba(255,255,255,0.9)"/>
          <circle cx="36" cy="23" r="0.6" fill="rgba(100,200,255,0.5)"/>
          <path d="M32 22 Q36 21 40 23" stroke="rgba(0,0,0,0.2)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M65 47 Q71 49 72 55 Q73 58 70 58" stroke={`url(#${skinGrad})`} strokeWidth="4" strokeLinecap="round" fill="none"/>
          <path d="M70 58 Q68 62 66 59" stroke="#4a3828" strokeWidth="3" strokeLinecap="round" fill="none"/>
        </svg>
      );
    }

    case 'raccoon': {
      const furGrad = `rfur_${id}`;
      const faceGrad = `rface_${id}`;
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id={furGrad} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#c8b898" />
              <stop offset="50%" stopColor={color} />
              <stop offset="100%" stopColor="#2a2018" />
            </radialGradient>
            <radialGradient id={faceGrad} cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#f0e8d8" />
              <stop offset="100%" stopColor="#c8b890" />
            </radialGradient>
          </defs>
          <ellipse cx="40" cy="54" rx="20" ry="15" fill={`url(#${furGrad})`} />
          <path d="M58 50 Q70 43 72 33 Q70 26 63 28 Q61 34 59 42 Q61 46 58 50" fill="#2a2018"/>
          <path d="M59 46 Q67 41 68 33" fill="none" stroke="#b8a880" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M60 41 Q65 37 66 30" fill="none" stroke="#2a2018" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M60 36 Q64 33 65 27" fill="none" stroke="#b8a880" strokeWidth="2" strokeLinecap="round"/>
          <ellipse cx="24" cy="19" rx="8" ry="10" fill={`url(#${furGrad})`} />
          <ellipse cx="56" cy="19" rx="8" ry="10" fill={`url(#${furGrad})`} />
          <ellipse cx="24" cy="20" rx="5" ry="7" fill="#b06858" opacity="0.5"/>
          <ellipse cx="56" cy="20" rx="5" ry="7" fill="#b06858" opacity="0.5"/>
          <ellipse cx="40" cy="36" rx="20" ry="18" fill={`url(#${furGrad})`} />
          <ellipse cx="29" cy="33" rx="9.5" ry="7.5" fill="rgba(18,12,6,0.78)" />
          <ellipse cx="51" cy="33" rx="9.5" ry="7.5" fill="rgba(18,12,6,0.78)" />
          <ellipse cx="40" cy="27" rx="7" ry="4" fill="rgba(240,235,215,0.65)" />
          <ellipse cx="40" cy="43" rx="8.5" ry="6.5" fill={`url(#${faceGrad})`} />
          <circle cx="29" cy="33" r="4.5" fill="rgba(10,6,2,0.96)"/>
          <circle cx="51" cy="33" r="4.5" fill="rgba(10,6,2,0.96)"/>
          <circle cx="30.8" cy="31.2" r="1.8" fill="rgba(255,255,255,0.95)"/>
          <circle cx="52.8" cy="31.2" r="1.8" fill="rgba(255,255,255,0.95)"/>
          <circle cx="29" cy="33" r="2" fill="rgba(70,40,10,0.45)"/>
          <circle cx="51" cy="33" r="2" fill="rgba(70,40,10,0.45)"/>
          <ellipse cx="40" cy="41" rx="3.8" ry="2.8" fill="#200e08"/>
          <path d="M40 43.5 Q37 46 34 46" stroke="#200e08" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <path d="M40 43.5 Q43 46 46 46" stroke="#200e08" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <ellipse cx="38.5" cy="40" rx="1.8" ry="1.2" fill="rgba(255,255,255,0.42)"/>
          <path d="M25 64 Q21 70 22 74 Q25 77 27 72 L29 64" fill={`url(#${furGrad})`}/>
          <path d="M55 64 Q59 70 58 74 Q55 77 53 72 L51 64" fill={`url(#${furGrad})`}/>
          <path d="M29 56 Q21 59 18 65" stroke={`url(#${furGrad})`} strokeWidth="6" strokeLinecap="round" fill="none"/>
          <path d="M51 56 Q59 59 62 65" stroke={`url(#${furGrad})`} strokeWidth="6" strokeLinecap="round" fill="none"/>
          <ellipse cx="40" cy="56" rx="10" ry="7.5" fill="rgba(210,200,175,0.28)"/>
        </svg>
      );
    }

    case 'dog': {
      const furGrad = `dfur_${id}`;
      const faceGrad = `dface_${id}`;
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id={furGrad} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ecd098" />
              <stop offset="50%" stopColor={color} />
              <stop offset="100%" stopColor="#503010" />
            </radialGradient>
            <radialGradient id={faceGrad} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#f8e0a8" />
              <stop offset="100%" stopColor="#d0a050" />
            </radialGradient>
          </defs>
          <path d="M63 44 Q74 35 76 26 Q74 19 69 23 Q67 30 64 39" fill={`url(#${furGrad})`} stroke="#503010" strokeWidth="0.5"/>
          <ellipse cx="40" cy="54" rx="22" ry="16" fill={`url(#${furGrad})`} />
          <rect x="22" y="62" width="11" height="15" rx="5.5" fill={`url(#${furGrad})`}/>
          <rect x="35" y="64" width="10" height="13" rx="5" fill={`url(#${furGrad})`}/>
          <rect x="47" y="64" width="10" height="13" rx="5" fill={`url(#${furGrad})`}/>
          <path d="M18 24 Q8 16 9 33 Q11 43 21 41" fill={`url(#${furGrad})`}/>
          <path d="M10 27 Q9 36 15 40" stroke="rgba(0,0,0,0.15)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <ellipse cx="36" cy="32" rx="20" ry="18" fill={`url(#${furGrad})`} />
          <ellipse cx="34" cy="43" rx="10.5" ry="7.5" fill={`url(#${faceGrad})`} />
          <ellipse cx="34" cy="40" rx="7.5" ry="4.5" fill="rgba(255,255,255,0.22)"/>
          <circle cx="27" cy="27" r="4.8" fill="#120800"/>
          <circle cx="43" cy="26" r="4.8" fill="#120800"/>
          <circle cx="28.8" cy="25.2" r="1.9" fill="rgba(255,255,255,0.95)"/>
          <circle cx="44.8" cy="24.2" r="1.9" fill="rgba(255,255,255,0.95)"/>
          <circle cx="27" cy="27" r="2.2" fill="rgba(90,50,0,0.38)"/>
          <circle cx="43" cy="26" r="2.2" fill="rgba(90,50,0,0.38)"/>
          <path d="M22 23 Q27 21 32 23" stroke="rgba(70,35,0,0.4)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <path d="M38 22 Q43 20 48 22" stroke="rgba(70,35,0,0.4)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <ellipse cx="34" cy="41" rx="5.5" ry="3.8" fill="#180600"/>
          <path d="M34 44.5 Q30 48 26 48" stroke="#180600" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <path d="M34 44.5 Q38 48 42 48" stroke="#180600" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <ellipse cx="32.5" cy="39.5" rx="2.2" ry="1.4" fill="rgba(255,255,255,0.38)"/>
          <ellipse cx="34" cy="49" rx="5" ry="3.5" fill="#d05068"/>
          <path d="M34 47 L34 52" stroke="rgba(0,0,0,0.2)" strokeWidth="1.2" fill="none"/>
          <path d="M20 44 Q12 37 10 38 Q9 42 14 43" fill={`url(#${furGrad})`} opacity="0.5"/>
          <path d="M20 45 Q10 42 10 46 Q10 49 16 47" stroke={`url(#${furGrad})`} strokeWidth="4" strokeLinecap="round" fill="none"/>
          <path d="M37 53 Q36 50 36 46" stroke={`url(#${furGrad})`} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.3"/>
          <path d="M20 44 Q12 47 13 53 Q14 58 18 56" stroke={`url(#${furGrad})`} strokeWidth="5.5" strokeLinecap="round" fill="none"/>
          <path d="M50 44 Q58 47 57 53 Q56 58 52 56" stroke={`url(#${furGrad})`} strokeWidth="5.5" strokeLinecap="round" fill="none"/>
          <path d="M37 54 Q36 51 35 46" stroke="rgba(0,0,0,0)" fill="none"/>
          <path d="M20 46 Q10 43 9 47 Q9 52 15 49" fill={`url(#${furGrad})`} opacity="0.5"/>
          <path d="M21 44 Q8 41 8 47 Q8 53 16 50" stroke={`url(#${furGrad})`} strokeWidth="4.5" strokeLinecap="round" fill="none"/>
        </svg>
      );
    }

    default:
      return <div style={{ width: size, height: size, background: color, borderRadius: '50%' }} />;
  }
}

export const ANIMAL_NAMES: Record<string, string> = {
  sea_turtle: 'Jūros vėžlys',
  elephant: 'Dramblys',
  raccoon: 'Meškėnas',
  dog: 'Šuo',
};

export default function AnimalIcons({ families, selectedFamilies, onToggle, onFamilyClick }: AnimalIconsProps) {
  const totalUnique = new Set(families.flatMap((f) => f.visited_countries)).size;
  const totalCountries = 195;

  return (
    <div className="flex flex-col gap-2">
      {families.map((family) => {
        const isSelected = selectedFamilies.has(family.id);
        const count = family.visited_countries.length;
        return (
          <div key={family.id} className="flex items-stretch gap-1.5">
            <button
              onClick={() => onToggle(family.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group pointer-events-auto flex-1"
              style={{
                background: isSelected ? `${family.color}1a` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isSelected ? family.color + '44' : 'rgba(255,255,255,0.07)'}`,
              }}
              title={family.members.join(', ')}
            >
              <div
                className="flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={{ filter: isSelected ? 'none' : 'grayscale(0.7) opacity(0.4)' }}
              >
                <AnimalSvg animal={family.animal} color={family.color} size={30} />
              </div>
              <div className="flex flex-col items-start min-w-0 flex-1">
                <span
                  className="text-xs font-medium leading-tight"
                  style={{ color: isSelected ? family.color : 'rgba(255,255,255,0.35)' }}
                >
                  {ANIMAL_NAMES[family.animal] ?? family.name}
                </span>
                <span className="text-white/25 text-[10px] leading-tight truncate max-w-[100px]">
                  {family.members.join(', ')}
                </span>
              </div>
              <span
                className="text-xs font-semibold tabular-nums flex-shrink-0"
                style={{ color: isSelected ? family.color + 'cc' : 'rgba(255,255,255,0.2)' }}
              >
                {count}
              </span>
            </button>
            <button
              onClick={() => onFamilyClick?.(family.id)}
              className="px-2.5 rounded-xl transition-all duration-200 pointer-events-auto flex items-center justify-center"
              style={{
                background: isSelected ? `${family.color}15` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isSelected ? family.color + '33' : 'rgba(255,255,255,0.07)'}`,
              }}
              title="Prideti šalį"
            >
              <svg
                width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                style={{ color: isSelected ? family.color : 'rgba(255,255,255,0.25)' }}
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        );
      })}

      <div
        className="mt-1 px-3 py-2.5 rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <p className="text-white/25 text-[10px] tracking-widest uppercase mb-1">Visa šeimyna</p>
        <p className="text-white/70 text-sm font-light">
          <span className="text-white font-semibold">{totalUnique}</span>
          <span className="text-white/30"> / {totalCountries} šalių</span>
        </p>
      </div>
    </div>
  );
}
