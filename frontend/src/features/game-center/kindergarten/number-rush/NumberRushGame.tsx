import React, { useState } from 'react';
import { Instructions } from '../../shared/Instructions';
import { GameFeedback } from '../../shared/GameFeedback';
import { ProgressIndicator } from '../../shared/ProgressIndicator';
import { GameTimer } from '../../shared/GameTimer';
import { TurnCallBanner } from '../../session-manager/TurnCallBanner';
import { useGameSession } from '../../session-manager/useGameSession';
import { NumberRushChallenge } from './types';

const INITIAL_CHALLENGE: NumberRushChallenge = {
  id: 'nr-lvl-1',
  level: 1,
  targetNumber: 4,
  options: [2, 4, 7, 1],
  timeLimitSec: 30,
};

export const NumberRushGame: React.FC = () => {
  const { isTurnReady } = useGameSession();
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);
  const [attemptKey, setAttemptKey] = useState(0);

  const handleSelectNumber = (num: number) => {
    setSelectedNumber(num);
    if (num === INITIAL_CHALLENGE.targetNumber) {
      setFeedback('success');
    } else {
      setFeedback('retry');
    }
  };

  const handleReset = () => {
    setSelectedNumber(null);
    setFeedback(null);
    setAttemptKey((prev) => prev + 1);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <TurnCallBanner />

      <div className="w-full flex justify-between items-center mb-4 max-w-3xl">
        <Instructions
          title="Number Rush"
          instructionText={`Cepat sentuh angka ${INITIAL_CHALLENGE.targetNumber} sebelum waktu habis!`}
        />
      </div>

      <div className="mb-6 flex items-center gap-4 flex-wrap justify-center">
        <ProgressIndicator currentLevel={INITIAL_CHALLENGE.level} totalLevels={3} starsEarned={1} />
        <GameTimer
          key={attemptKey}
          initialSeconds={INITIAL_CHALLENGE.timeLimitSec}
          isRunning={isTurnReady && feedback === null}
          onTimeUp={() => setFeedback('retry')}
        />
      </div>

      {/* Target Number Display */}
      <div className="bg-white rounded-3xl border-4 border-amber-400 px-10 py-6 mb-8 text-center kid-shadow">
        <span className="text-sm font-black uppercase tracking-wider text-amber-700 block mb-1">
          Cari Angka
        </span>
        <span className="text-6xl md:text-7xl font-black text-indigo-950">
          {INITIAL_CHALLENGE.targetNumber}
        </span>
      </div>

      {/* Touch Options */}
      <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
        {INITIAL_CHALLENGE.options.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleSelectNumber(num)}
            className={`w-24 h-24 md:w-32 md:h-32 rounded-3xl font-black text-4xl md:text-5xl border-4 kid-shadow active:scale-95 transition-all touch-target-large flex items-center justify-center ${
              selectedNumber === num
                ? 'bg-amber-300 border-amber-500 text-amber-950'
                : 'bg-emerald-400 border-emerald-500 text-emerald-950 hover:bg-emerald-300'
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      <GameFeedback
        type={feedback}
        message={
          feedback === 'success'
            ? 'Cepat dan tepat! Kamu menemukan angkanya!'
            : 'Ups, coba cari angka yang sesuai lagi ya!'
        }
        onNext={() => alert('Level berikutnya!')}
        onRetry={handleReset}
      />
    </div>
  );
};
