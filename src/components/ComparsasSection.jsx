import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  Copy,
  Check,
  ArrowRight,
  Trophy,
  Music2,
  Clock3,
} from 'lucide-react';
import { COMPARSAS_EVENT, isValidHttpsUrl, normalizeComparsasDate } from '../config/clubData';
import { useClubSettings } from '../hooks/useClubSettings';
import HudCard from './ui/HudCard';
import DiagonalButton from './ui/DiagonalButton';

export default function ComparsasSection({ isStandalonePage = false }) {
  const { comparsasFormUrl, comparsasDate, comparsasLocation, comparsasActive } = useClubSettings();
  const [copied, setCopied] = useState(false);

  const hasValidFormUrl = isValidHttpsUrl(comparsasFormUrl);
  const registrationsOpen = comparsasActive && hasValidFormUrl;

  async function handleCopyLink() {
    if (!hasValidFormUrl || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(comparsasFormUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard not available
    }
  }

  return (
    <section
      id="comparsas"
      className={`relative overflow-hidden ${isStandalonePage ? 'py-10' : 'py-24'} bg-hud-surface/40 border-y border-hud-border`}
    >
      {/* Subtle festive red & gold ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-10 w-80 h-80 bg-hud-gold/10 rounded-full blur-[110px]" />
        <div className="absolute -bottom-24 left-10 w-80 h-80 bg-hud-accent/10 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Event Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-hud-gold/10 border border-hud-gold/40 px-4 py-1.5 mb-5">
            <Sparkles size={14} className="text-hud-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-hud-gold">
              {COMPARSAS_EVENT.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-hud-text mb-4">
            {COMPARSAS_EVENT.title}
          </h2>

          <p className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-hud-accent bg-hud-accent/10 border border-hud-accent/30 px-4 py-1 mb-5">
            {COMPARSAS_EVENT.organizer}
          </p>

          <p className="text-base sm:text-lg text-hud-text-secondary leading-relaxed">
            {COMPARSAS_EVENT.subtitle}
          </p>
        </div>

        <aside
          aria-labelledby="comparsas-registration-notice"
          className="mb-8 grid gap-6 rounded-2xl border-2 border-hud-gold/50 bg-gradient-to-r from-hud-gold/10 via-hud-surface to-hud-accent/10 p-6 shadow-[0_0_35px_rgba(56,189,248,0.12)] sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-hud-gold">
              ¡Buenas noticias!
            </p>
            <h3 id="comparsas-registration-notice" className="text-2xl font-black uppercase tracking-tight text-hud-text sm:text-3xl">
              Ampliamos la capacidad del concurso
            </h3>
            <p className="mt-2 text-base text-hud-text-secondary sm:text-lg">
              Ahora cada equipo puede inscribir hasta <strong className="text-hud-gold">25 estudiantes</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-hud-accent/40 bg-hud-bg/70 px-5 py-4 text-center lg:min-w-64">
            <p className="text-xs font-black uppercase tracking-widest text-hud-accent">
              Último día para inscribirse
            </p>
            <p className="mt-1 text-lg font-black text-hud-text">¡Es hasta hoy!</p>
            <p className="mt-1 text-sm text-hud-text-secondary">Miércoles 16 de diciembre de 2026</p>
          </div>
        </aside>

        {/* Main 2-column Event Card + Official Registration Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Event Details & Steps */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-gold mb-2">
                  <Calendar size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Fecha</span>
                </div>
                <p className="text-sm font-semibold text-hud-text">{normalizeComparsasDate(comparsasDate)}</p>
              </HudCard>

              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-accent mb-2">
                  <MapPin size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Sede</span>
                </div>
                <p className="text-sm font-semibold text-hud-text">{comparsasLocation}</p>
              </HudCard>

              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-gold mb-2">
                  <Users size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Participación</span>
                </div>
                <p className="text-sm font-semibold text-hud-text">{COMPARSAS_EVENT.modality}</p>
              </HudCard>
            </div>

            <HudCard clip="diagonal" className="flex-1">
              <h3 className="text-lg font-bold uppercase tracking-wider text-hud-text mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-hud-gold" />
                Bases del concurso
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {COMPARSAS_EVENT.highlights.map((item) => (
                  <div key={item.title} className="bg-hud-bg/70 border border-hud-border p-4">
                    <h4 className="text-sm font-bold text-hud-text mb-1.5">{item.title}</h4>
                    <p className="text-xs text-hud-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

            </HudCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-gold mb-3">
                  <Clock3 size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Cronograma</span>
                </div>
                <ul className="space-y-2 text-xs text-hud-text-secondary leading-relaxed">
                  <li><strong className="text-hud-text">Cierre de inscripciones:</strong> hoy, miércoles 16 de diciembre de 2026.</li>
                  <li><strong className="text-hud-text">Entrega de pista:</strong> un día antes del evento.</li>
                  <li><strong className="text-hud-text">Presentación:</strong> miércoles 23 de diciembre de 2026 a las 11:00 a. m.</li>
                </ul>
              </HudCard>

              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-accent mb-3">
                  <Music2 size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Evaluación</span>
                </div>
                <ul className="space-y-2 text-xs text-hud-text-secondary leading-relaxed">
                  <li><strong className="text-hud-text">Expresión y energía:</strong> 40%</li>
                  <li><strong className="text-hud-text">Coordinación:</strong> 30%</li>
                  <li><strong className="text-hud-text">Creatividad y vestuario:</strong> 30%</li>
                </ul>
              </HudCard>

              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-gold mb-3">
                  <Trophy size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Premios</span>
                </div>
                <p className="text-xs text-hud-text-secondary leading-relaxed">
                  Gran reconocimiento para el equipo ganador y premio especial al mejor desempeño.
                </p>
              </HudCard>
            </div>
          </div>

          {/* Right: Official registration CTA */}
          <div className="lg:col-span-5 flex">
            <HudCard variant="gold" clip="both" className="w-full flex flex-col justify-between relative">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 border ${
                      registrationsOpen
                        ? 'bg-green-500/15 text-green-400 border-green-500/40'
                        : 'bg-gray-500/15 text-gray-400 border-gray-500/40'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        registrationsOpen ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
                      }`}
                    />
                    {registrationsOpen
                      ? 'Inscripciones Abiertas'
                      : comparsasActive
                        ? 'Convocatoria por Confirmar'
                        : 'Convocatoria Cerrada'}
                  </span>
                  <span className="text-xs font-mono text-hud-gold uppercase">Inscripción Oficial</span>
                </div>

                <h3 className="text-2xl font-black uppercase tracking-tight text-hud-text mb-3">
                  ¡Registra al equipo que representará a tu carrera!
                </h3>

                <p className="text-sm text-hud-text-secondary leading-relaxed mb-6">
                  Forma a tu equipo y registra a los participantes que representarán a tu carrera en el <strong className="text-hud-text">Concurso de Coreografías de Fin de Año ESPE</strong>.
                </p>

                <a
                  href={hasValidFormUrl ? comparsasFormUrl : COMPARSAS_EVENT.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir el registro del concurso mediante código QR"
                  className="mx-auto mb-6 block w-fit rounded-sm border border-hud-gold/40 bg-white p-2 transition-transform hover:scale-[1.02]"
                >
                  <img
                    src="/qr-inscripcion-comparsas.jpeg"
                    alt="Código QR para la inscripción al Concurso de Coreografías de Fin de Año"
                    className="h-44 w-44 object-contain sm:h-52 sm:w-52"
                  />
                </a>
                <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-hud-gold">
                  Escanea el QR y registra a tu equipo
                </p>
              </div>

              <div className="space-y-3">
                {comparsasActive && hasValidFormUrl ? (
                  <>
                    <DiagonalButton
                      href={comparsasFormUrl}
                      className="w-full flex items-center justify-center gap-2 !bg-hud-gold hover:!bg-yellow-500 !text-black"
                    >
                      Registrar mi equipo
                      <ExternalLink size={16} />
                    </DiagonalButton>

                    <div className="flex items-center justify-between gap-2 bg-hud-bg border border-hud-border px-3 py-2 text-xs">
                      <span className="text-hud-text-secondary truncate">{comparsasFormUrl}</span>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-1 text-hud-gold hover:text-yellow-300 font-bold uppercase shrink-0 cursor-pointer"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="bg-hud-bg border border-hud-gold/40 p-4 text-sm space-y-3">
                    <p className="font-bold text-hud-gold">
                      {comparsasActive
                        ? 'Enlace de registro pendiente de publicación'
                        : 'El registro se encuentra cerrado actualmente.'}
                    </p>
                    <p className="text-xs text-hud-text-secondary leading-relaxed">
                      {comparsasActive
                        ? 'El Club Team ESPE está ultimando el registro oficial. Si eres administrador del club, puedes pegar el enlace de inscripción desde el Panel de Administración.'
                        : 'Mantente atento a las novedades del Club Team ESPE para próximas convocatorias.'}
                    </p>
                  </div>
                )}

                {!isStandalonePage && (
                  <Link
                    to="/comparsas"
                    className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest text-hud-text-secondary hover:text-hud-gold transition-colors pt-2"
                  >
                    Ver página dedicada del evento
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </HudCard>
          </div>
        </div>
      </div>
    </section>
  );
}
