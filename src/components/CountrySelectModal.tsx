import { useState, useRef, useEffect } from 'react';
import type { Family } from '../lib/supabase';
import { LT_COUNTRY_NAMES } from '../lib/lt_countries';
import { AnimalSvg, ANIMAL_NAMES } from './AnimalIcons';

interface CountrySelectModalProps {
  families: Family[];
  onClose: () => void;
  onAddCountry: (familyId: string, countryId: string) => void;
  onRemoveCountry: (familyId: string, countryId: string) => void;
  preselectedFamilyId?: string | null;
  clickedCountryId?: string | null;
  clickedCountryName?: string | null;
}

const ALL_COUNTRIES: { id: string; name: string }[] = Object.entries(LT_COUNTRY_NAMES)
  .filter(([id]) => id.length === 3 && id === id.toUpperCase() && !id.includes('_'))
  .map(([id, name]) => ({ id, name }))
  .sort((a, b) => a.name.localeCompare(b.name, 'lt'));

export default function CountrySelectModal({
  families,
  onClose,
  onAddCountry,
  onRemoveCountry,
  preselectedFamilyId,
  clickedCountryId,
  clickedCountryName,
}: CountrySelectModalProps) {
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    preselectedFamilyId ?? families[0]?.id ?? ''
  );
  const [search, setSearch] = useState(clickedCountryName ?? '');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedFamily = families.find((f) => f.id === selectedFamilyId);

  const filteredCountries = ALL_COUNTRIES.filter((c) => {
    const q = search.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
  });

  const alreadyHas = (countryId: string) =>
    selectedFamily?.visited_countries.includes(countryId) ?? false;

  useEffect(() => {
    setHighlightIdx(0);
  }, [search]);

  useEffect(() => {
    if (clickedCountryId && selectedFamily && !alreadyHas(clickedCountryId)) {
      setSearch(clickedCountryName ?? '');
    }
  }, [clickedCountryId]);

  function handleSelect(country: { id: string; name: string }) {
    if (!selectedFamily) return;
    if (alreadyHas(country.id)) {
      onRemoveCountry(selectedFamily.id, country.id);
    } else {
      onAddCountry(selectedFamily.id, country.id);
    }
    setSearch('');
    setIsOpen(false);
    searchRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') setIsOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      setHighlightIdx((i) => Math.min(i + 1, filteredCountries.length - 1));
    } else if (e.key === 'ArrowUp') {
      setHighlightIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      if (filteredCountries[highlightIdx]) handleSelect(filteredCountries[highlightIdx]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSearch('');
    }
  }

  useEffect(() => {
    if (isOpen && listRef.current) {
      const item = listRef.current.children[highlightIdx] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIdx, isOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative z-10 w-full max-w-md mx-4 rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(5,15,35,0.98) 0%, rgba(8,20,45,0.98) 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h2 className="text-white/90 text-base font-medium tracking-wide">
            Prideti šalį
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white/80 hover:bg-white/8 transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pt-5 pb-4">
          <p className="text-white/40 text-xs tracking-widest uppercase mb-3">Šeima</p>
          <div className="flex gap-2 flex-wrap">
            {families.map((family) => (
              <button
                key={family.id}
                onClick={() => setSelectedFamilyId(family.id)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200"
                style={{
                  background: selectedFamilyId === family.id
                    ? `${family.color}22`
                    : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${selectedFamilyId === family.id ? family.color + '66' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                <AnimalSvg animal={family.animal} color={family.color} size={22} />
                <span
                  className="text-xs font-medium"
                  style={{ color: selectedFamilyId === family.id ? family.color : 'rgba(255,255,255,0.4)' }}
                >
                  {ANIMAL_NAMES[family.animal] ?? family.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {selectedFamily && (
          <div className="px-6 pb-5">
            <p className="text-white/40 text-xs tracking-widest uppercase mb-3">
              Aplankytos šalys ({selectedFamily.visited_countries.length})
            </p>

            {selectedFamily.visited_countries.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4 max-h-24 overflow-y-auto">
                {selectedFamily.visited_countries.map((cid) => {
                  const cname = LT_COUNTRY_NAMES[cid] ?? cid;
                  return (
                    <span
                      key={cid}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: `${selectedFamily.color}22`,
                        border: `1px solid ${selectedFamily.color}55`,
                        color: selectedFamily.color,
                      }}
                    >
                      {cname}
                      <button
                        onClick={() => onRemoveCountry(selectedFamily.id, cid)}
                        className="ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  );
                })}
              </div>
            )}

            <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Ieškoti šalies</p>
            <div className="relative">
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl cursor-text"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid ${isOpen ? selectedFamily.color + '60' : 'rgba(255,255,255,0.1)'}`,
                  transition: 'border-color 0.2s',
                }}
                onClick={() => { setIsOpen(true); searchRef.current?.focus(); }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/30 flex-shrink-0">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  ref={searchRef}
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setIsOpen(true); }}
                  onFocus={() => setIsOpen(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="Šalies pavadinimas..."
                  className="flex-1 bg-transparent text-white/90 text-sm placeholder-white/25 outline-none"
                />
                {search && (
                  <button onClick={() => { setSearch(''); setIsOpen(false); }} className="text-white/30 hover:text-white/60">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>

              {isOpen && filteredCountries.length > 0 && (
                <div
                  ref={listRef}
                  className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-y-auto z-50"
                  style={{
                    background: 'rgba(8,20,45,0.98)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
                    maxHeight: '220px',
                  }}
                >
                  {filteredCountries.map((country, idx) => {
                    const has = alreadyHas(country.id);
                    return (
                      <button
                        key={country.id}
                        onClick={() => handleSelect(country)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-left transition-all duration-100"
                        style={{
                          background: idx === highlightIdx
                            ? `${selectedFamily.color}18`
                            : 'transparent',
                          borderLeft: has ? `3px solid ${selectedFamily.color}` : '3px solid transparent',
                        }}
                        onMouseEnter={() => setHighlightIdx(idx)}
                      >
                        <span
                          className="text-sm"
                          style={{ color: has ? selectedFamily.color : 'rgba(255,255,255,0.75)' }}
                        >
                          {country.name}
                        </span>
                        {has && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: selectedFamily.color }}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
