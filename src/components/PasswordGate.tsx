import { useState, useEffect } from 'react';
import { getPassword } from '../lib/supabase';

interface PasswordGateProps {
  children: React.ReactNode;
}

const SESSION_KEY = 'skz_auth';

export default function PasswordGate({ children }: PasswordGateProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [correctPassword, setCorrectPassword] = useState<string | null>(null);

  useEffect(() => {
    const session = sessionStorage.getItem(SESSION_KEY);
    if (session === 'true') {
      setUnlocked(true);
    }
    getPassword().then((pw) => {
      setCorrectPassword(pw);
      setLoading(false);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setChecking(true);
    setError(false);

    await new Promise((r) => setTimeout(r, 300));

    if (input === correctPassword) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      setUnlocked(true);
    } else {
      setError(true);
      setInput('');
    }
    setChecking(false);
  }

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-[#000510]">
        <div className="w-10 h-10 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
      </div>
    );
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-[#000510] overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-500/30 border border-blue-400/20 flex items-center justify-center shadow-2xl shadow-blue-500/20 mb-2">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-300">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <h1 className="text-white/90 text-xl font-light tracking-[0.1em] text-center">
            Kur mano šeima yra nukeliavusi? 🤔
          </h1>
          <p className="text-white/30 text-sm font-light tracking-wider">
            Įveskite slaptažodį
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 w-full max-w-xs">
          <div className="relative w-full">
            <input
              type="password"
              value={input}
              onChange={(e) => { setInput(e.target.value); setError(false); }}
              placeholder="Slaptažodis..."
              autoFocus
              className={`w-full px-5 py-3.5 rounded-xl bg-white/5 border text-white/90 text-sm tracking-wider placeholder-white/20 outline-none transition-all duration-200 focus:bg-white/8 ${
                error
                  ? 'border-red-400/60 focus:border-red-400/80'
                  : 'border-white/10 focus:border-blue-400/50'
              }`}
            />
          </div>

          {error && (
            <p className="text-red-400/80 text-xs tracking-wide animate-pulse">
              Neteisingas slaptažodis
            </p>
          )}

          <button
            type="submit"
            disabled={!input || checking}
            className="w-full py-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 hover:border-blue-400/50 text-blue-300 text-sm font-light tracking-widest uppercase transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {checking ? 'Tikrinama...' : 'Įeiti'}
          </button>
        </form>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <p className="text-white/15 text-xs font-light tracking-widest uppercase">
          Šeimos kelionių žemėlapis
        </p>
      </div>
    </div>
  );
}
