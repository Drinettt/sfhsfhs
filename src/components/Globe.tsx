import { useEffect, useRef, useState } from 'react';
import { GlobeEngine } from '../lib/engine';
import { getFamilies, getCountryVisits, getVisitPhotos, deleteVisitPhoto, supabase, type Family } from '../lib/supabase';
import AnimalIcons from './AnimalIcons';
import CountrySelector from './CountrySelector';
import CountryVisitEditor from './CountryVisitEditor';
import PhotoGalleryModal from './PhotoGalleryModal';

function FlagToggleButton({ showFlags, onToggle }: { showFlags: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="pointer-events-auto relative flex items-center gap-2.5 px-4 py-2.5 rounded-2xl transition-all duration-300 select-none group"
      style={{
        background: showFlags
          ? 'linear-gradient(135deg, rgba(34,197,94,0.18) 0%, rgba(16,185,129,0.12) 100%)'
          : 'rgba(255,255,255,0.05)',
        border: showFlags
          ? '1px solid rgba(34,197,94,0.35)'
          : '1px solid rgba(255,255,255,0.1)',
        boxShadow: showFlags
          ? '0 4px 20px rgba(34,197,94,0.15), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 4px 12px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(12px)',
      }}
      title={showFlags ? 'Slėpti vėliavas' : 'Rodyti vėliavas'}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
      >
        <rect x="6" y="4" width="2.5" height="28" rx="1.25" fill={showFlags ? '#a3e635' : 'rgba(255,255,255,0.35)'}/>
        <path d="M8.5 6 L28 10 L8.5 18 Z" fill={showFlags ? '#ef4444' : 'rgba(255,255,255,0.2)'} />
        <path d="M8.5 6 L18 8 L8.5 12 Z" fill={showFlags ? '#ffffff' : 'rgba(255,255,255,0.1)'} opacity="0.7"/>
        <path d="M18 8 L28 10 L18 12 L8.5 12 L18 8 Z" fill={showFlags ? '#3b82f6' : 'rgba(255,255,255,0.15)'} opacity="0.85"/>
        <circle
          cx="29"
          cy="27"
          r="5.5"
          fill={showFlags ? 'rgba(34,197,94,0.9)' : 'rgba(239,68,68,0.7)'}
          style={{ transition: 'fill 0.3s' }}
        />
        {showFlags ? (
          <path d="M26.5 27 L28.2 28.8 L31.5 25.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        ) : (
          <path d="M27 25 L31 29 M31 25 L27 29" stroke="white" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
        )}
      </svg>
      <span
        className="text-xs font-medium tracking-wide"
        style={{ color: showFlags ? 'rgba(163,230,53,0.9)' : 'rgba(255,255,255,0.4)' }}
      >
        {showFlags ? 'Vėliavos' : 'Vėliavos'}
      </span>
    </button>
  );
}

interface CountryWithPhotos {
  code: string;
  photos: Array<{ id: string; url: string; createdAt: string }>;
}

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GlobeEngine | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [families, setFamilies] = useState<Family[]>([]);
  const [selectedFamilies, setSelectedFamilies] = useState<Set<string>>(new Set());
  const [showFlags, setShowFlags] = useState(true);
  const [showCountrySelector, setShowCountrySelector] = useState(false);
  const [selectedFamilyForEditor, setSelectedFamilyForEditor] = useState<string | null>(null);
  const [countryVisits, setCountryVisits] = useState<Map<string, CountryWithPhotos>>(new Map());
  const [showEditor, setShowEditor] = useState(false);
  const [editorCountry, setEditorCountry] = useState<{ code: string; name: string } | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [galleryCountry, setGalleryCountry] = useState<{ code: string; name: string; photos: Array<{ id: string; url: string; createdAt: string }> } | null>(null);

  const loadCountryVisits = async () => {
    const visitsMap = new Map<string, CountryWithPhotos>();

    for (const family of families) {
      const visits = await getCountryVisits(family.id);
      for (const visit of visits) {
        const photos = await getVisitPhotos(visit.id);
        const key = `${family.id}-${visit.country_code}`;
        visitsMap.set(key, {
          code: visit.country_code,
          photos: photos.map(p => ({
            id: p.id,
            url: supabase.storage.from('country-photos').getPublicUrl(p.photo_url).data.publicUrl,
            createdAt: p.created_at,
          })),
        });
      }
    }

    setCountryVisits(visitsMap);
  };

  useEffect(() => {
    getFamilies().then((data) => {
      setFamilies(data);
      setSelectedFamilies(new Set(data.map((f) => f.id)));
    });
  }, []);

  useEffect(() => {
    if (families.length > 0) {
      loadCountryVisits();
    }
  }, [families]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new GlobeEngine(canvas, {
      onCountryHover: setHoveredCountry,
      onLoadStart: () => setIsLoading(true),
      onLoadEnd: () => setIsLoading(false),
    });
    engineRef.current = engine;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        engine.setSize(width, height);
      }
    });
    observer.observe(canvas.parentElement!);

    return () => {
      observer.disconnect();
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || families.length === 0) return;
    const visible = families.filter((f) => selectedFamilies.has(f.id));
    engine.setFamilies(visible);
  }, [families, selectedFamilies]);

  useEffect(() => {
    engineRef.current?.setShowFlags(showFlags);
  }, [showFlags]);

  function handleToggle(id: string) {
    setSelectedFamilies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const handleFamilyPlusClick = (familyId: string) => {
    setSelectedFamilyForEditor(familyId);
    setShowCountrySelector(true);
  };

  const handleCountrySelect = (country: { code: string; name: string }) => {
    setEditorCountry(country);
    setShowCountrySelector(false);
    setShowEditor(true);
  };

  const handleEditorSave = async () => {
    await loadCountryVisits();
  };

  const handleCountryPhotos = (countryCode: string, countryName: string) => {
    const photos: Array<{ id: string; url: string; createdAt: string }> = [];

    for (const family of Array.from(selectedFamilies)) {
      const key = `${family}-${countryCode}`;
      const visit = countryVisits.get(key);
      if (visit?.photos) {
        photos.push(...visit.photos);
      }
    }

    if (photos.length > 0) {
      setGalleryCountry({ code: countryCode, name: countryName, photos });
      setShowGallery(true);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    await deleteVisitPhoto(photoId);
    await loadCountryVisits();
  };

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ cursor: 'grab' }}
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
            <p className="text-blue-300/70 text-sm font-light tracking-widest uppercase">
              Kraunama...
            </p>
          </div>
        </div>
      )}

      <div className="absolute top-5 right-6 z-20">
        <FlagToggleButton showFlags={showFlags} onToggle={() => setShowFlags((v) => !v)} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-8 pointer-events-none">
        <div
          className="transition-all duration-300 ease-out"
          style={{
            opacity: hoveredCountry ? 1 : 0,
            transform: hoveredCountry ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          <div className="px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl flex items-center gap-2">
            {hoveredCountry === 'Lietuva' && (
              <span className="text-xl">🇱🇹</span>
            )}
            <p className="text-white/90 text-sm font-light tracking-wider">
              {hoveredCountry}
            </p>
          </div>
        </div>
      </div>

      {families.length > 0 && (
        <div className="absolute top-20 left-6 flex flex-col gap-1">
          <p className="text-white/20 text-[10px] font-light tracking-widest uppercase mb-1 pl-1">
            Šeimos
          </p>
          <AnimalIcons
            families={families}
            selectedFamilies={selectedFamilies}
            onToggle={handleToggle}
          />
        </div>
      )}

      <div className="absolute bottom-6 right-6 flex flex-col gap-1.5 pointer-events-none">
        <p className="text-white/25 text-xs font-light tracking-widest text-right">LAIKYKITE IR SUKITE</p>
        <p className="text-white/25 text-xs font-light tracking-widest text-right">SLINKITE PRIARTINTI</p>
      </div>
    </div>
  );
}
