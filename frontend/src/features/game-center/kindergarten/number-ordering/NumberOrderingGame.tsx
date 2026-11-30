import React, { useState } from 'react';
import { Instructions } from '../../shared/Instructions';
import { GameFeedback } from '../../shared/GameFeedback';
import { ProgressIndicator } from '../../shared/ProgressIndicator';
import { TurnCallBanner } from '../../session-manager/TurnCallBanner';

export const NumberOrderingGame: React.FC = () => {
  // Initial level setup: Sequence 1 to 5, missing index 2 (number 3) and index 4 (number 5)
  const [placedSlots, setPlacedSlots] = useState<(number | null)[]>([1, 2, null, 4, null]);
  const [availableNumbers, setAvailableNumbers] = useState<number[]>([5, 3]);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);

  const handlePlaceNumber = (num: number) => {
    // Fill first empty slot
    const firstEmptyIndex = placedSlots.findIndex((s) => s === null);
    if (firstEmptyIndex === -1) return;

    const newSlots = [...placedSlots];
    newSlots[firstEmptyIndex] = num;
    setPlacedSlots(newSlots);
    setAvailableNumbers(availableNumbers.filter((n) => n !== num));

    // Check if finished
    const remainingEmpty = newSlots.findIndex((s) => s === null);
    if (remainingEmpty === -1) {
      const isCorrect = newSlots.every((val, idx) => val === idx + 1);
      setFeedback(isCorrect ? 'success' : 'retry');
    }
  };

  const handleReset = () => {
    setPlacedSlots([1, 2, null, 4, null]);
    setAvailableNumbers([5, 3]);
    setFeedback(null);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <TurnCallBanner />

      <div className="w-full flex justify-between items-center mb-4 max-w-3xl">
        <Instructions
          title="Susun Angka"
          instructionText="Sentuh angka di bawah untuk melengkapi urutan angka 1 sampai 5!"
        />
      </div>

      <div className="mb-6">
        <ProgressIndicator currentLevel={1} totalLevels={3} starsEarned={1} />
      </div>

      {/* Target Drop Zones */}
      <div className="flex gap-3 md:gap-6 justify-center my-6 flex-wrap">
        {placedSlots.map((num, idx) => (
          <div
            key={idx}
            className={`w-20 h-24 md:w-28 md:h-36 rounded-3xl flex items-center justify-center font-black text-3xl md:text-5xl border-4 ${
              num !== null
                ? 'bg-amber-300 text-amber-950 border-amber-500 kid-shadow'
                : 'bg-white/60 text-slate-400 border-dashed border-indigo-300'
            }`}
          >
            {num !== null ? num : '?'}
          </div>
        ))}
      </div>

      {/* Options Cards */}
      <div className="mt-8 flex gap-4 md:gap-6">
        {availableNumbers.map((num) => (
          <button
            key={num}
            onClick={() => handlePlaceNumber(num)}
            className="w-20 h-24 md:w-28 md:h-36 bg-emerald-400 text-emerald-950 border-4 border-emerald-500 rounded-3xl font-black text-3xl md:text-5xl kid-shadow active:scale-95 transition-all touch-target-large flex items-center justify-center"
          >
            {num}
          </button>
        ))}
      </div>

      <GameFeedback
        type={feedback}
        onNext={() => alert('Level berikutnya!')}
        onRetry={handleReset}
      />
    </div>
  );
};
