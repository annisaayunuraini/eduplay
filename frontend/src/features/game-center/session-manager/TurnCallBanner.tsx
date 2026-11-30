import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import { useGameSession } from './useGameSession';
import { Button } from '../../../components/ui/Button';

export const TurnCallBanner: React.FC = () => {
  const { participants, currentTurnIndex, isTurnReady, confirmTurnStart, mode } = useGameSession();

  const currentParticipant = participants[currentTurnIndex];

  if (isTurnReady || !currentParticipant) {
    return null;
  }

  const displayName = currentParticipant.student.nickname || currentParticipant.student.fullName;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 max-w-lg w-full text-center border-4 border-amber-400 shadow-2xl animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm mb-4">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Mode Permainan: {mode}</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-indigo-950 mb-2">
          Giliran Kamu!
        </h2>

        <div className="my-6 p-6 bg-gradient-to-r from-amber-100 to-indigo-100 rounded-2xl border-2 border-amber-300">
          <span className="text-3xl md:text-5xl font-black text-indigo-900 block">
            {displayName}
          </span>
          <p className="text-slate-600 text-sm mt-2 font-medium">
            Sentuh tombol &quot;Mulai Main&quot; untuk memulai permainanmu
          </p>
        </div>

        <Button
          variant="kid"
          size="kid-xl"
          onClick={confirmTurnStart}
          className="w-full justify-center gap-3"
        >
          <Play className="w-8 h-8 fill-amber-950" />
          <span>Mulai Main!</span>
        </Button>
      </div>
    </div>
  );
};
