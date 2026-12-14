export const CLUB_INFO = {
  name: 'Club Team ESPE',
  shortName: 'Team ESPE',
  campus: 'ESPE — Sede Santo Domingo',
  tagline: 'Club de Programación y Medios Digitales',
  description:
    'Somos el Club de Programación y Medios Digitales de la ESPE, Sede Santo Domingo. Un espacio para aprender, crear y compartir tecnología e ideas digitales en comunidad.',
  pillars: [
    {
      id: 'code',
      title: 'Programación',
      description:
        'Exploramos la programación y la tecnología como herramientas para aprender, resolver problemas y convertir ideas en proyectos.',
    },
    {
      id: 'media',
      title: 'Medios Digitales',
      description:
        'Descubrimos formas de comunicar y expresarnos mediante contenidos y herramientas digitales.',
    },
    {
      id: 'community',
      title: 'Comunidad',
      description:
        'Conectamos a estudiantes con intereses compartidos y fomentamos un entorno abierto para colaborar y crecer juntos.',
    },
  ],
};

export const COMPARSAS_EVENT = {
  id: 'comparsas-fin-de-ano-2026',
  badge: 'Evento Especial • Fin de Año 2026',
  title: 'Concurso de Coreografías de Fin de Año',
  organizer: 'Organizado por el Club Team ESPE',
  subtitle:
    'Convocatoria oficial para estudiantes de Biotecnología, Agropecuaria e ITIN.',
  campus: 'Hall del Edificio Principal',
  dateLabel: 'Miércoles 23 de diciembre de 2026 • 11:00 a. m.',
  modality: 'Un equipo por carrera',
  // Configurable vía variable de entorno VITE_COMPARSAS_FORM_URL o desde el Panel de Administración (Firestore settings/public)
  registrationFormUrl: (
    import.meta.env.VITE_COMPARSAS_FORM_URL ||
    'https://docs.google.com/spreadsheets/d/1-ztn37Ltcvxi82epBHgSMNjtECphzDWdo2Hourv9gao/edit?gid=2045541942#gid=2045541942'
  ).trim(),
  highlights: [
    {
      title: 'Equipos',
      description:
        'Participa con un equipo de máximo 10 integrantes. Cada presentación tendrá una duración de 5 minutos.',
    },
    {
      title: 'Música',
      description:
        'Cumbia, tecnocumbia, sanjuanito, saya, samba, mixes y otros ritmos sudamericanos.',
    },
    {
      title: 'Vestuario',
      description:
        'La vestimenta debe ser acorde al ritmo elegido.',
    },
  ],
};

export function normalizeComparsasDate(value) {
  const date = typeof value === 'string' ? value.trim() : '';
  if (!date) return COMPARSAS_EVENT.dateLabel;

  return date
    .replace(/\b12\s*:\s*15(?:\s*(?:[ap]\.?\s*m\.?|[ap]m))?/gi, '11:00')
    .replace(/\b11\s*:\s*00(?:\s*(?:[ap]\.?\s*m\.?|[ap]m))?/gi, '11:00')
    .replace(/11\s*:\s*00(?!\s*[ap]\.?\s*m\.?)/i, '11:00 a. m.');
}

export const DISCIPLINES = [
  { id: 'clash-royale', name: 'Clash Royale', slug: 'clash-royale', mode: '1v1', active: true, color: '#f59e0b' },
  { id: 'fortnite', name: 'Fortnite', slug: 'fortnite', mode: '1v1', active: true, color: '#8b5cf6' },
  { id: 'minecraft', name: 'Minecraft', slug: 'minecraft', mode: '1v1', active: true, color: '#22c55e' },
  { id: 'league-of-legends', name: 'League of Legends', slug: 'league-of-legends', mode: '5v5 / 1v1', active: true, color: '#3b82f6' },
  { id: 'dragon-ball', name: 'Dragon Ball Sparking Zero', slug: 'dragon-ball', mode: '1v1', active: true, color: '#f97316' },
  { id: 'fifa-26', name: 'FIFA 26', slug: 'fifa-26', mode: '1v1', active: true, color: '#06b6d4' },
  { id: 'mortal-kombat', name: 'Mortal Kombat', slug: 'mortal-kombat', mode: '1v1', active: true, color: '#ef4444' },
];

export const GAME_COLORS = Object.fromEntries(
  DISCIPLINES.map((d) => [d.id, d.color])
);

export function getDisciplineById(id) {
  return DISCIPLINES.find((d) => d.id === id) || null;
}

export const TOURNAMENT_DEADLINE_ISO = '2026-07-16T13:30:00-05:00';

export const TOURNAMENT_SCHEDULE = [
  {
    day: 'Fase Eliminatoria - Lab 1',
    date: '16 Jul 2026 • 14:00 (2 PM)',
    events: [
      'League of Legends',
      'Minecraft',
      'Clash Royale',
      'Fortnite',
      'Dragon Ball Sparking Zero',
      'FIFA 26',
      'Mortal Kombat',
    ],
  },
  {
    day: 'Finales - Lab 1',
    date: '17 Jul 2026 • 13:30 (1:30 PM)',
    events: [
      '13:30 - 14:15 | League of Legends (Bo3)',
      '13:30 - 14:00 | FIFA 26 (Bo3)',
      '13:30 - 13:45 | Fortnite (Bo3)',
      '14:15 - 14:30 | Minecraft (Bo3)',
      '14:30 - 14:40 | Clash Royale (Bo3)',
      '14:40 - 14:55 | Dragon Ball Sparking Zero (Bo3)',
      '14:55 - 15:10 | Mortal Kombat (Bo3)',
    ],
  },
];

export const TOURNAMENT_RULES = [
  {
    title: 'Inscripción y Pago',
    content:
      'El costo de inscripción es de $2.00 por disciplina ($10.00 equipo completo de LoL). El pago se realiza mediante transferencia bancaria y subiendo el comprobante en la plataforma para validación administrativa.',
  },
  {
    title: 'Formato de Competencia',
    content:
      'Todas las disciplinas se juegan en formato de eliminación directa (bracket). Las partidas son al mejor de 3 (Bo3) y los brackets se actualizan en tiempo real desde la plataforma.',
  },
  {
    title: 'Política de W.O. (Walkover)',
    content:
      'Si un jugador no se presenta dentro de los 10 minutos posteriores a la hora programada de su partida, se otorgará W.O. automático a su oponente.',
  },
  {
    title: 'Conducta y Fair Play',
    content:
      'Se espera un comportamiento respetuoso entre todos los participantes. El uso de trampas, exploits o software no autorizado resultará en descalificación inmediata.',
  },
  {
    title: 'Comunicación Oficial',
    content:
      'Toda la comunicación oficial del club y los torneos se coordina por medio de la plataforma del Club Team ESPE y los canales estudiantiles autorizados.',
  },
];

/**
 * Validate that an external URL uses HTTPS protocol.
 * @param {string} url
 * @returns {boolean}
 */
export function isValidHttpsUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
