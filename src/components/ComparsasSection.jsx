import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
import { COMPARSAS_EVENT, isValidHttpsUrl } from '../config/clubData';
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

        {/* Main 2-column Event Card + Google Forms Registration Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Event Details & Steps */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <HudCard className="!p-4">
                <div className="flex items-center gap-2 text-hud-gold mb-2">
                  <Calendar size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Fecha</span>
                </div>
                <p className="text-sm font-semibold text-hud-text">{comparsasDate}</p>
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
                ¿Qué incluye la jornada?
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

              <div className="border-t border-hud-border pt-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-hud-text-secondary mb-3">
                  Pasos para inscribir tu comparsa
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COMPARSAS_EVENT.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-hud-text-secondary">
                      <span className="text-xs font-mono font-bold text-hud-gold bg-hud-gold/10 border border-hud-gold/30 px-2 py-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </HudCard>
          </div>

          {/* Right: Official Google Forms Registration CTA */}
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
                  <span className="text-xs font-mono text-hud-gold uppercase">Google Forms</span>
                </div>

                <h3 className="text-2xl font-black uppercase tracking-tight text-hud-text mb-3">
                  Registro de Comparsas
                </h3>

                <p className="text-sm text-hud-text-secondary leading-relaxed mb-6">
                  Para participar en las <strong className="text-hud-text">Comparsas Fin de Año ESPE</strong> organizadas por el <strong className="text-hud-text">Club Team ESPE</strong>, registra a tu grupo, carrera o delegación en el formulario oficial de Google Forms.
                </p>

                <ul className="space-y-2.5 text-sm text-hud-text-secondary mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-hud-gold shrink-0" />
                    <span>Formulario único por comparsa o equipo participante</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-hud-gold shrink-0" />
                    <span>Incluye datos del representante, carrera y temática</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-hud-gold shrink-0" />
                    <span>Coordinación directa con la directiva del Club Team ESPE</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                {comparsasActive && hasValidFormUrl ? (
                  <>
                    <DiagonalButton
                      href={comparsasFormUrl}
                      className="w-full flex items-center justify-center gap-2 !bg-hud-gold hover:!bg-yellow-500 !text-black"
                    >
                      Registrarme en Google Forms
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
                        ? 'Enlace de Google Forms pendiente de publicación'
                        : 'El registro en Google Forms se encuentra cerrado actualmente.'}
                    </p>
                    <p className="text-xs text-hud-text-secondary leading-relaxed">
                      {comparsasActive
                        ? 'El Club Team ESPE está ultimando el formulario oficial de inscripción. Si eres administrador del club, puedes pegar el enlace de Google Forms ahora mismo desde el Panel de Administración.'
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
