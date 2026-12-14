import { useState, useEffect } from 'react';
import { collection, getCountFromServer, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/client';
import { getPublicSettings, savePublicSettings } from '../../firebase/services';
import { publicSettingsSchema } from '../../schemas';
import { COMPARSAS_EVENT, normalizeComparsasDate } from '../../config/clubData';
import { Users, DollarSign, Trophy, Layout, CreditCard, Sparkles, Save, ExternalLink } from 'lucide-react';
import HudCard from '../../components/ui/HudCard';
import StatCard from '../../components/ui/StatCard';
import DiagonalButton from '../../components/ui/DiagonalButton';
import SectionTitle from '../../components/ui/SectionTitle';

const NAV_CARDS = [
  {
    icon: Users,
    title: 'Gestión de Roles',
    description: 'Asignar roles de administrador, juez o jugador a los usuarios registrados.',
    href: '/admin/roles',
  },
  {
    icon: CreditCard,
    title: 'Gestión de Pagos',
    description: 'Aprobar o rechazar pagos de inscripción de los participantes.',
    href: '/admin/payments',
  },
  {
    icon: Trophy,
    title: 'Brackets del Torneo',
    description: 'Generar y administrar los brackets de eliminación por disciplina.',
    href: '/admin/brackets',
  },
  {
    icon: DollarSign,
    title: 'Tesorería',
    description: 'Resumen financiero, ingresos por disciplina y exportar reportes.',
    href: '/admin/treasury',
  },
];

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalPlayers: 0,
    totalRevenue: 0,
    totalRegistrations: 0,
    pendingPayments: 0,
  });

  const [eventConfig, setEventConfig] = useState({
    comparsasFormUrl: COMPARSAS_EVENT.registrationFormUrl || '',
    comparsasDate: COMPARSAS_EVENT.dateLabel,
    comparsasLocation: COMPARSAS_EVENT.campus,
    comparsasActive: true,
  });
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMsg, setConfigMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    async function loadMetrics() {
      try {
        const usersSnap = await getCountFromServer(collection(db, 'users'));
        const regsSnap = await getCountFromServer(collection(db, 'registrations'));

        const pendingQuery = query(collection(db, 'registrations'), where('paymentStatus', '==', 'pending'));
        const pendingSnap = await getCountFromServer(pendingQuery);

        const approvedQuery = query(collection(db, 'registrations'), where('paymentStatus', '==', 'approved'));
        const approvedDocs = await getDocs(approvedQuery);
        const revenue = approvedDocs.docs.reduce((acc, docSnap) => acc + (docSnap.data().amount || 0), 0);

        setMetrics({
          totalPlayers: usersSnap.data().count,
          totalRegistrations: regsSnap.data().count,
          pendingPayments: pendingSnap.data().count,
          totalRevenue: revenue,
        });
      } catch (err) {
        console.error('Error loading metrics:', err);
      }
    }

    async function loadPublicConfig() {
      try {
        const remote = await getPublicSettings();
        if (remote) {
          setEventConfig({
            comparsasFormUrl: remote.comparsasFormUrl ?? COMPARSAS_EVENT.registrationFormUrl ?? '',
            comparsasDate: normalizeComparsasDate(remote.comparsasDate),
            comparsasLocation: remote.comparsasLocation || COMPARSAS_EVENT.campus,
            comparsasActive: remote.comparsasActive !== undefined ? Boolean(remote.comparsasActive) : true,
          });
        }
      } catch (err) {
        console.error('Error loading club public settings:', err);
      }
    }

    loadMetrics();
    loadPublicConfig();
  }, []);

  async function handleSaveConfig(e) {
    e.preventDefault();
    setConfigMsg({ type: '', text: '' });

    const parsed = publicSettingsSchema.safeParse(eventConfig);
    if (!parsed.success) {
      setConfigMsg({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Verifica los datos ingresados.',
      });
      return;
    }

    setSavingConfig(true);
    try {
      await savePublicSettings(parsed.data);
      setConfigMsg({
        type: 'success',
        text: 'Configuración de Comparsas Fin de Año guardada y publicada en la web.',
      });
    } catch (err) {
      console.error('Error saving public settings:', err);
      setConfigMsg({
        type: 'error',
        text: 'Error al guardar en Firestore. Verifica tus permisos de administrador.',
      });
    } finally {
      setSavingConfig(false);
    }
  }

  return (
    <div className="space-y-8 text-gray-100">
      <div>
        <SectionTitle>Panel de Administración</SectionTitle>
        <p className="text-gray-400">
          Gestión central del Club Team ESPE, eventos y torneos.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Jugadores"
          value={metrics.totalPlayers}
          variant="default"
        />
        <StatCard
          icon={DollarSign}
          label="Total Recaudado"
          value={`$${metrics.totalRevenue.toFixed(2)}`}
          variant="success"
        />
        <StatCard
          icon={Layout}
          label="Inscripciones Totales"
          value={metrics.totalRegistrations}
          variant="info"
        />
        <StatCard
          icon={CreditCard}
          label="Pagos Pendientes"
          value={metrics.pendingPayments}
          variant="warning"
        />
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {NAV_CARDS.map((card) => (
          <HudCard key={card.href}>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/10 border border-red-500/30">
                <card.icon className="w-6 h-6 text-red-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-200 mb-1">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{card.description}</p>
                <DiagonalButton to={card.href}>Acceder</DiagonalButton>
              </div>
            </div>
          </HudCard>
        ))}
      </div>

      {/* Club Event Configuration (Comparsas registration URL) */}
      <HudCard variant="gold">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-hud-gold/10 border border-hud-gold/30">
              <Sparkles className="w-5 h-5 text-hud-gold" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-100">
                Concurso de Coreografías — Enlace de Registro
              </h3>
              <p className="text-xs text-gray-400">
                Actualiza aquí el enlace oficial de inscripción y los detalles visibles en la página del club.
              </p>
            </div>
          </div>
          <DiagonalButton to="/comparsas" variant="secondary" className="!py-2 !px-4 text-xs inline-flex items-center gap-2">
            Ver Página del Evento
            <ExternalLink size={14} />
          </DiagonalButton>
        </div>

        {configMsg.text && (
          <div
            className={`mb-4 p-3 border text-sm ${
              configMsg.type === 'error'
                ? 'border-red-500/50 bg-red-500/10 text-red-400'
                : 'border-green-500/50 bg-green-500/10 text-green-400'
            }`}
          >
            {configMsg.text}
          </div>
        )}

        <form onSubmit={handleSaveConfig} className="space-y-4">
          <div>
            <label htmlFor="comparsasFormUrl" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
              Enlace oficial de registro (https://...)
            </label>
            <input
              id="comparsasFormUrl"
              type="url"
              value={eventConfig.comparsasFormUrl}
              onChange={(e) => setEventConfig((prev) => ({ ...prev, comparsasFormUrl: e.target.value }))}
              placeholder="https://docs.google.com/forms/d/e/..."
              className="w-full bg-hud-bg border border-hud-border text-gray-100 px-3 py-2.5 text-sm focus:outline-none focus:border-hud-gold transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comparsasDate" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Fecha y Horario del Evento
              </label>
              <input
                id="comparsasDate"
                type="text"
                value={eventConfig.comparsasDate}
                onChange={(e) => setEventConfig((prev) => ({ ...prev, comparsasDate: e.target.value }))}
                placeholder="Ej: 23 de diciembre de 2026 • 11:00"
                className="w-full bg-hud-bg border border-hud-border text-gray-100 px-3 py-2.5 text-sm focus:outline-none focus:border-hud-gold transition-colors"
              />
            </div>

            <div>
              <label htmlFor="comparsasLocation" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Lugar / Sede
              </label>
              <input
                id="comparsasLocation"
                type="text"
                value={eventConfig.comparsasLocation}
                onChange={(e) => setEventConfig((prev) => ({ ...prev, comparsasLocation: e.target.value }))}
                placeholder="ESPE — Campus Santo Domingo"
                className="w-full bg-hud-bg border border-hud-border text-gray-100 px-3 py-2.5 text-sm focus:outline-none focus:border-hud-gold transition-colors"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={eventConfig.comparsasActive}
              onChange={(e) => setEventConfig((prev) => ({ ...prev, comparsasActive: e.target.checked }))}
              className="accent-hud-gold w-4 h-4"
            />
            Inscripciones abiertas para Comparsas Fin de Año ESPE
          </label>

          <div>
            <DiagonalButton type="submit" disabled={savingConfig} className="inline-flex items-center gap-2">
              <Save size={16} />
              {savingConfig ? 'Guardando...' : 'Guardar Configuración'}
            </DiagonalButton>
          </div>
        </form>
      </HudCard>
    </div>
  );
}
