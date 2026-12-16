import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  ExternalLink,
  Gamepad2,
  Medal,
  MapPin,
  Menu,
  MonitorPlay,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { CLUB_INFO } from '../config/clubData';
import ComparsasSection from '../components/ComparsasSection';

const PILLAR_ICONS = {
  code: Code2,
  media: MonitorPlay,
  community: UsersRound,
};

const CLUB_HIGHLIGHTS = [
  {
    id: 'gaming-tournament',
    category: 'Segunda edición próximamente',
    title: 'Torneo de videojuegos',
    description:
      'El Club Team ESPE organizó la primera edición y ya prepara una segunda. Pronto compartiremos más información.',
    Icon: Gamepad2,
  },
  {
    id: 'autonomous-sumo',
    category: 'Logro del club',
    title: 'Segundo lugar en sumo autónomo',
    description:
      'Estudiantes del Team ESPE, Club de Robótica y Programación, obtuvieron el segundo lugar en sumo autónomo en el XII Concurso Internacional de Robótica Robotronic, realizado en la ESPOCH.',
    sourceUrl: 'https://www.facebook.com/ESPE.U.SD/posts/1530885745499367/',
    Icon: Medal,
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="club-home relative min-h-screen overflow-hidden bg-[#07111c] text-white">
      <header className="relative z-20 border-b border-white/10 bg-[#07111c]/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <Link to="/" onClick={closeMenu} className="flex min-w-0 items-center gap-3">
            <img
              src="/team-espe-logo.png"
              alt="Logo Club Team ESPE"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-black uppercase tracking-[0.16em] sm:text-base">
                Club Team ESPE
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                Santo Domingo
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.16em] md:flex">
            <a className="normal-case tracking-normal text-sky-300 transition hover:text-sky-200" href="#comparsas">Coreografías</a>
            <a className="text-white/70 transition hover:text-sky-300" href="#club">El club</a>
            <a className="text-white/70 transition hover:text-sky-300" href="#areas">Lo que hacemos</a>
            <a className="text-white/70 transition hover:text-sky-300" href="#trayectoria">Logros</a>
            <a className="text-white/70 transition hover:text-sky-300" href="#unete">Únete</a>
          </div>

          <a
            href="#comparsas"
            className="hidden items-center gap-2 rounded-xl border border-sky-200/30 bg-gradient-to-r from-sky-300 to-cyan-400 px-5 py-3 text-xs font-black uppercase tracking-wider text-[#07111c] shadow-lg shadow-sky-400/10 transition hover:-translate-y-0.5 hover:shadow-sky-400/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 md:inline-flex"
          >
            Ver concurso
            <ArrowRight size={15} />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="rounded-lg border border-white/15 p-2 text-white md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#07111c] px-5 py-5 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm font-bold uppercase tracking-wider">
              <a className="normal-case tracking-normal text-sky-300" href="#comparsas" onClick={closeMenu}>Coreografías</a>
              <a href="#club" onClick={closeMenu}>El club</a>
              <a href="#areas" onClick={closeMenu}>Lo que hacemos</a>
              <a href="#trayectoria" onClick={closeMenu}>Logros</a>
              <a href="#unete" onClick={closeMenu}>Únete al club</a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/[0.08] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 sm:text-xs">
              <MapPin size={14} />
              {CLUB_INFO.campus}
            </div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-sky-300 sm:text-sm">
              Programación · Medios digitales · Comunidad
            </p>
            <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Creamos
              <span className="block text-sky-300">lo digital.</span>
              <span className="block text-white/75">Lo vivimos juntos.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {CLUB_INFO.description}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#comparsas"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200/30 bg-gradient-to-r from-sky-300 to-cyan-400 px-7 py-4 text-sm font-black uppercase tracking-wider text-[#07111c] shadow-xl shadow-sky-400/10 transition hover:-translate-y-0.5 hover:shadow-sky-400/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
              >
                <Sparkles size={17} />
                Ver concurso
                <ArrowRight size={17} />
              </a>
              <a
                href="#club"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:border-sky-300/60 hover:bg-white/[0.04]"
              >
                Explorar
                <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-4">
            <div className="absolute aspect-square w-[88%] rounded-full border border-sky-300/15" />
            <div className="absolute aspect-square w-[70%] rounded-full border border-sky-300/20" />
            <div className="absolute aspect-square w-[52%] rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative flex aspect-square w-[78%] items-center justify-center rounded-[2rem] border border-white/10 bg-[#0b1c2b]/80 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.4)] backdrop-blur">
              <img
                src="/team-espe-logo.png"
                alt="Club Team ESPE, Club de Programación y Medios Digitales"
                className="w-full max-w-[270px] object-contain drop-shadow-[0_0_30px_rgba(56,189,248,0.16)]"
              />
            </div>
            <div className="absolute bottom-4 right-0 rounded-xl border border-white/10 bg-[#0b1c2b]/90 px-4 py-3 shadow-xl sm:right-2">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">Comunidad</p>
              <p className="mt-1 text-sm font-extrabold text-sky-200">ESPE · Santo Domingo</p>
            </div>
          </div>
        </section>

        <ComparsasSection />

        <section id="club" className="scroll-mt-8 border-y border-white/10 bg-[#0b1c2b]/65 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Quiénes somos</p>
              <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                Un club para aprender, crear y compartir.
              </h2>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-lg leading-8 text-slate-300">
                {CLUB_INFO.tagline}. Reunimos a estudiantes con curiosidad por la tecnología y las ideas creativas para construir una comunidad abierta, colaborativa y hecha en la ESPE.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-white/65">
                <span className="h-px w-10 bg-sky-300" />
                {CLUB_INFO.campus}
              </div>
            </div>
          </div>
        </section>

        <section id="areas" className="scroll-mt-8 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Nuestro espacio</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Ideas que toman forma.</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Un punto de encuentro para explorar la tecnología, expresarse con herramientas digitales y conectar con otras personas.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CLUB_INFO.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[pillar.id] || UsersRound;
                return (
                  <article
                    key={pillar.id}
                    className="group min-h-64 rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-sky-300/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.2em] text-sky-300">0{index + 1}</span>
                      <Icon size={23} className="text-sky-300 transition group-hover:scale-110" />
                    </div>
                    <h3 className="mt-12 text-xl font-extrabold">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="trayectoria" className="scroll-mt-8 border-y border-white/10 bg-[#0b1c2b]/65 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Nuestra trayectoria</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Ideas que también compiten.</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Organizamos actividades y representamos al club en espacios de tecnología e innovación.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {CLUB_HIGHLIGHTS.map(({ id, category, title, description, sourceUrl, Icon }) => (
                <article
                  key={id}
                  className="rounded-2xl border border-white/10 bg-[#07111c]/70 p-7 sm:p-9"
                >
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">{category}</p>
                      <h3 className="mt-4 text-2xl font-black leading-tight">{title}</h3>
                    </div>
                    <Icon size={28} className="shrink-0 text-sky-300" />
                  </div>
                  <p className="mt-5 max-w-xl leading-7 text-slate-300">{description}</p>
                  {sourceUrl && (
                    <a
                      href={sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-300 transition hover:text-sky-200"
                    >
                      Ver publicación en Facebook
                      <ExternalLink size={15} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="unete" className="scroll-mt-8 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-sky-300/20 bg-gradient-to-br from-sky-400/10 via-[#0b1c2b] to-[#0b1c2b] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-300">Inscripciones próximamente</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Únete al Club Team ESPE.</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Pronto publicaremos el formulario de ingreso o el contacto por WhatsApp para que puedas sumarte.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full border border-sky-300/30 bg-sky-300/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-sky-200">
              Próximamente
            </span>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#07111c]/80 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <img src="/team-espe-logo.png" alt="" className="h-10 w-10 object-contain" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em]">Club Team ESPE</p>
              <p className="mt-1 text-xs text-white/45">Programación y Medios Digitales</p>
            </div>
          </div>
          <p className="text-xs text-white/45">{CLUB_INFO.campus}</p>
          <a href="#unete" className="text-xs font-bold uppercase tracking-wider text-sky-300 hover:text-sky-200">
            Únete al club
          </a>
        </div>
      </footer>
    </div>
  );
}
