import { Link } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';
import GameBadge from '../../components/ui/GameBadge';
import HudCard from '../../components/ui/HudCard';
import SectionTitle from '../../components/ui/SectionTitle';
import { DISCIPLINES } from '../../config/clubData';

export default function DisciplineList() {
  return (
    <div className="space-y-6 text-gray-100">
      <div className="flex items-center gap-3 mb-2">
        <Gamepad2 className="w-6 h-6 text-red-500" />
        <SectionTitle>Disciplinas del Torneo</SectionTitle>
      </div>
      <p className="text-gray-400 mb-8">
        Consulta las disciplinas disponibles y revisa sus llaves oficiales.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DISCIPLINES.map((discipline) => (
          <HudCard key={discipline.id}>
            <div className="flex items-start justify-between mb-3">
              <GameBadge name={discipline.name} slug={discipline.slug} />
              <span
                className={`text-xs px-2 py-0.5 border ${
                  discipline.active
                    ? 'border-green-500/50 text-green-400 bg-green-500/10'
                    : 'border-gray-600 text-gray-500 bg-gray-800/50'
                }`}
              >
                {discipline.active ? 'Activa' : 'Inactiva'}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Modo</span>
                <span className="text-gray-200">{discipline.mode}</span>
              </div>
            </div>
            {discipline.active && (
              <Link
                to={`/brackets?discipline=${discipline.slug}`}
                className="block mt-4 text-center text-xs text-red-400 border border-red-500/30 py-2 hover:bg-red-500/10 transition-colors"
              >
                Ver Bracket
              </Link>
            )}
          </HudCard>
        ))}
      </div>
    </div>
  );
}
