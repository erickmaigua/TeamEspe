import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Swords, Loader2, Calendar } from 'lucide-react';
import HudCard from '../../components/ui/HudCard';
import StatusBadge from '../../components/ui/StatusBadge';
import GameBadge from '../../components/ui/GameBadge';
import { useCollection } from '../../hooks/useFirestore';
import { where } from 'firebase/firestore';
import { DISCIPLINES } from '../../config/clubData';

const ROUND_COLORS = [
  'border-l-blue-500',
  'border-l-purple-500',
  'border-l-red-500',
  'border-l-yellow-500',
];

export default function BracketView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('discipline');
  const validInitial = DISCIPLINES.some((d) => d.id === initialParam)
    ? initialParam
    : 'clash-royale';

  const [selectedDiscipline, setSelectedDiscipline] = useState(validInitial);

  useEffect(() => {
    const param = searchParams.get('discipline');
    if (param && DISCIPLINES.some((d) => d.id === param)) {
      setSelectedDiscipline(param);
    }
  }, [searchParams]);

  const handleSelectDiscipline = (id) => {
    setSelectedDiscipline(id);
    setSearchParams({ discipline: id }, { replace: true });
  };

  // Real-time listener for matches of the selected discipline
  const { data: dbMatches, loading } = useCollection('matches', [
    where('disciplineId', '==', selectedDiscipline),
  ]);

  // Sort matches locally to ensure proper bracket tree rendering
  const matches = [...dbMatches].sort((a, b) => {
    if (a.round !== b.round) return a.round - b.round;
    return a.bracketPosition - b.bracketPosition;
  });

  const rounds = [...new Set(matches.map((m) => m.round))].sort((a, b) => a - b);
  const discipline = DISCIPLINES.find((d) => d.id === selectedDiscipline);

  function getRoundLabel(round, totalRounds) {
    if (totalRounds > 1 && round === totalRounds) return 'Final';
    if (totalRounds > 2 && round === totalRounds - 1) return 'Semifinal';
    return `Ronda ${round}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <Swords className="w-5 h-5 text-red-500" />
        <p className="text-sm text-hud-text-secondary">
          Selecciona una disciplina para ver las llaves y resultados en tiempo real.
        </p>
      </div>

      {/* Discipline Selector */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {DISCIPLINES.map((d) => (
            <button
              key={d.id}
              onClick={() => handleSelectDiscipline(d.id)}
              className={`px-4 py-2 text-sm border transition-colors cursor-pointer ${
                selectedDiscipline === d.id
                  ? 'bg-red-500/20 border-red-500 text-red-400'
                  : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Discipline Badge */}
      {discipline && (
        <div className="mb-4">
          <GameBadge name={discipline.name} slug={discipline.slug} />
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-red-500" />
        </div>
      ) : matches.length > 0 ? (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-8 min-w-max">
            {rounds.map((round, roundIndex) => {
              const roundMatches = matches.filter((m) => m.round === round);
              const colorClass = ROUND_COLORS[roundIndex % ROUND_COLORS.length];
              return (
                <div key={round} className="flex flex-col gap-4 min-w-64">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider text-center mb-2">
                    {getRoundLabel(round, rounds.length)}
                  </h4>
                  <div className="flex flex-col gap-4 justify-around flex-1">
                    {roundMatches.map((match) => (
                      <HudCard key={match.id} className={`border-l-2 ${colorClass}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">
                            Partida {match.matchIndex !== undefined ? match.matchIndex + 1 : match.id}
                          </span>
                          <StatusBadge status={match.status} />
                        </div>
                        {match.scheduledTime && (
                          <div className="mb-2 flex items-center gap-1.5 text-xs text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded w-fit">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(match.scheduledTime).toLocaleString('es-EC')}</span>
                          </div>
                        )}
                        <div className="space-y-1">
                          <div
                            className={`flex justify-between items-center px-2 py-1 text-sm ${
                              match.winnerId === match.playerAId && match.winnerId != null
                                ? 'bg-green-500/10 text-green-300'
                                : 'text-gray-300'
                            }`}
                          >
                            <span className="truncate pr-2">{match.playerAName || (match.round === 1 && match.status === 'walkover' ? 'LIBRE' : 'Por definir')}</span>
                            <span className="font-bold">{match.playerAScore || 0}</span>
                          </div>
                          <div
                            className={`flex justify-between items-center px-2 py-1 text-sm ${
                              match.winnerId === match.playerBId && match.winnerId != null
                                ? 'bg-green-500/10 text-green-300'
                                : 'text-gray-300'
                            }`}
                          >
                            <span className="truncate pr-2">{match.playerBName || (match.round === 1 && match.status === 'walkover' ? 'LIBRE' : 'Por definir')}</span>
                            <span className="font-bold">{match.playerBScore || 0}</span>
                          </div>
                        </div>
                      </HudCard>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <HudCard>
          <p className="text-gray-500 text-center py-8">
            No hay brackets generados para esta disciplina todavía.
          </p>
        </HudCard>
      )}
    </div>
  );
}
