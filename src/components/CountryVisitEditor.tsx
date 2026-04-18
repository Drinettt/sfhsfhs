import { useState, useRef } from 'react';
import { X, Upload, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CountryVisitEditorProps {
  familyId: string;
  countryCode: string;
  countryName: string;
  onClose: () => void;
  onSave: () => Promise<void>;
}

export default function CountryVisitEditor({
  familyId,
  countryCode,
  countryName,
  onClose,
  onSave,
}: CountryVisitEditorProps) {
  const [year, setYear] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) {
          setError('Tik nuotraukos yra leidžiamos');
          continue;
        }

        const fileExt = file.name.split('.').pop();
        const fileName = `${familyId}/${countryCode}/${Date.now()}-${Math.random()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('country-photos')
          .upload(fileName, file);

        if (uploadError) {
          setError(`Klaida įkeliant: ${file.name}`);
        }

        setUploadProgress(Math.round(((i + 1) / files.length) * 100));
      }

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      await onSave();
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSave = async () => {
    try {
      const { data: existingVisit } = await supabase
        .from('country_visits')
        .select('id')
        .eq('family_id', familyId)
        .eq('country_code', countryCode)
        .maybeSingle();

      if (existingVisit) {
        await supabase
          .from('country_visits')
          .update({ year: year ? parseInt(year) : null })
          .eq('id', existingVisit.id);
      } else {
        await supabase
          .from('country_visits')
          .insert({
            family_id: familyId,
            country_code: countryCode,
            year: year ? parseInt(year) : null,
          });
      }

      await onSave();
      onClose();
    } catch (err) {
      setError('Klaida išsaugant duomenis');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a1428] border border-white/10 rounded-3xl shadow-2xl w-96 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-light text-lg tracking-wide">
            {countryName}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={20} className="text-white/60" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-white/60 text-sm mb-2">Metai (neprivaloma)</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="1900"
              max={new Date().getFullYear()}
              placeholder="pvz. 2024"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50"
            />
          </div>

          <div>
            <label className="block text-white/60 text-sm mb-2">Nuotraukos</label>
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                disabled={isUploading}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-white/20 rounded-xl hover:border-white/40 transition-colors disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
                    <span className="text-white/60 text-sm">{uploadProgress}%</span>
                  </>
                ) : (
                  <>
                    <Upload size={16} className="text-white/40" />
                    <span className="text-white/60 text-sm">Pasirinkite nuotraukas</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="px-3 py-2 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white/80 rounded-xl transition-colors"
          >
            Atšaukti
          </button>
          <button
            onClick={handleSave}
            disabled={isUploading}
            className="flex-1 px-4 py-2.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-xl transition-colors disabled:opacity-50"
          >
            Išsaugoti
          </button>
        </div>
      </div>
    </div>
  );
}
