import Globe from './components/Globe';
import PasswordGate from './components/PasswordGate';

export default function App() {
  return (
    <PasswordGate>
      <div className="w-screen h-screen overflow-hidden bg-[#000510]">
        <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-6 pointer-events-none">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400/60 to-cyan-500/60 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <span className="text-white/80 text-sm font-light tracking-[0.08em]">
              Kur mano šeima yra nukeliavusi? 🤔
            </span>
          </div>
          <div className="text-white/25 text-xs font-light tracking-widest uppercase">
            Šeimos žemėlapis
          </div>
        </header>

        <Globe />
      </div>
    </PasswordGate>
  );
}
