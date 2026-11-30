import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllRegisteredGames } from './game.registry';
import { GameMode } from '../../types';
import { Play, Sparkles, Users, Award, ShieldAlert } from 'lucide-react';
import { useGameSession } from './session-manager/useGameSession';

export const GameCenterHome: React.FC = () => {
  const games = getAllRegisteredGames();
  const [selectedMode, setSelectedMode] = useState<GameMode>('INDIVIDUAL');
  const { initSession } = useGameSession();

  const handleStartGame = (slug: string) => {
    initSession(
      `session-${Date.now()}`,
      slug,
      selectedMode,
      [
        {
          student: { id: 'tk-1', fullName: 'Faiz Ramadhan', nickname: 'Faiz' },
          turnOrder: 1,
          hasPlayed: false,
          score: 0,
        },
        {
          student: { id: 'tk-2', fullName: 'Aisyah Putri', nickname: 'Aisyah' },
          turnOrder: 2,
          hasPlayed: false,
          score: 0,
        },
      ],
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-6 px-4">
      {/* Game Center Header */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-black text-sm mb-3">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Area Bermain TK &bull; Multi-Player Ready</span>
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-indigo-950 tracking-tight">
          Game Center EduPlay
        </h1>
        <p className="text-base md:text-lg font-medium text-slate-600 mt-2">
          Pilih permainan edukatif seru untuk mengasah numerasi, literasi, dan kreativitas!
        </p>
      </div>

      {/* Mode Selection Bar */}
      <div className="bg-white/80 backdrop-blur rounded-3xl p-4 shadow-md border-2 border-indigo-100 mb-8 max-w-xl mx-auto flex items-center justify-center gap-2">
        <button
          onClick={() => setSelectedMode('INDIVIDUAL')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all ${
            selectedMode === 'INDIVIDUAL'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Individual</span>
        </button>

        <button
          onClick={() => setSelectedMode('COOPERATIVE')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all ${
            selectedMode === 'COOPERATIVE'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Cooperative</span>
        </button>

        <button
          onClick={() => setSelectedMode('TEAM_BATTLE')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all ${
            selectedMode === 'TEAM_BATTLE'
              ? 'bg-amber-500 text-amber-950 shadow-md'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Team Battle</span>
        </button>
      </div>

      {/* Game Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map(({ definition }) => (
          <div
            key={definition.slug}
            className="bg-white rounded-3xl p-6 border-4 border-amber-300 kid-shadow flex flex-col justify-between hover:-translate-y-1 transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">
                  {definition.category}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-800 rounded-lg">
                  {definition.stage}
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-2">
                {definition.title}
              </h3>
              <p className="text-sm text-slate-600 font-medium mb-6">
                {definition.description}
              </p>
            </div>

            <Link
              to={`/game-center/play/${definition.slug}`}
              onClick={() => handleStartGame(definition.slug)}
              className="w-full py-4 bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-lg rounded-2xl border-2 border-amber-500 kid-shadow flex items-center justify-center gap-2 active:scale-95 transition-all touch-target-large"
            >
              <Play className="w-6 h-6 fill-amber-950" />
              <span>Main Sekarang</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
