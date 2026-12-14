import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageShell({ title, children, showBack = false }) {
  const navigate = useNavigate();

  return (
    <div className="club-home relative min-h-screen overflow-hidden bg-[#07111c] text-white">
      <nav className="relative z-20 border-b border-white/10 bg-[#07111c]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img src="/team-espe-logo.png" alt="Logo Club Team ESPE" className="h-12 w-12 object-contain" />
            <span>
              <span className="block text-sm font-black uppercase tracking-[0.16em] sm:text-base">Club Team ESPE</span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                Santo Domingo
              </span>
            </span>
          </Link>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="mb-8 flex items-center gap-4">
          {showBack && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full border border-white/15 p-2 text-white/70 transition hover:border-sky-300/50 hover:text-sky-200"
              aria-label="Volver"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 className="border-l-2 border-sky-300 pl-4 text-2xl font-black uppercase tracking-wider sm:text-3xl">
            {title}
          </h1>
        </div>

        <main>{children}</main>
      </div>
    </div>
  );
}
