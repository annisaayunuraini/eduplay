import React, { useState } from 'react';
import { Instructions } from '../../shared/Instructions';
import { GameFeedback } from '../../shared/GameFeedback';
import { ProgressIndicator } from '../../shared/ProgressIndicator';
import { TurnCallBanner } from '../../session-manager/TurnCallBanner';
import { getGameAssetUrl } from '@/utils/asset.util';

export const PictureWordMatchGame: React.FC = () => {
  const currentItem = {
    word: 'CAT',
    translation: 'Kucing',
    subPath: 'animals/cat.svg',
  };

  const imageUrl = getGameAssetUrl('kindergarten', 'picture-word-match', currentItem.subPath);
  const options = ['DOG', 'CAT', 'FISH'];
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);
  const [imageError, setImageError] = useState(false);

  const handleSelect = (word: string) => {
    setSelectedWord(word);
    if (word === currentItem.word) {
      setFeedback('success');
    } else {
      setFeedback('retry');
    }
  };

  const handleRetry = () => {
    setSelectedWord(null);
    setFeedback(null);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <TurnCallBanner />

      <div className="w-full flex justify-between items-center mb-4 max-w-3xl">
        <Instructions
          title="Pasangkan Gambar dan Kata"
          instructionText="Lihat gambar di bawah, lalu pilih kata Bahasa Inggris yang sesuai!"
        />
      </div>

      <div className="mb-6">
        <ProgressIndicator currentLevel={1} totalLevels={5} starsEarned={1} />
      </div>

      {/* Picture Display via Local Asset Management */}
      <div className="w-56 h-56 md:w-64 md:h-64 bg-white rounded-3xl border-4 border-amber-400 p-4 flex flex-col items-center justify-center kid-shadow mb-8">
        {imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt={currentItem.word}
            onError={() => setImageError(true)}
            className="w-36 h-36 md:w-44 md:h-44 object-contain"
          />
        ) : (
          <div className="text-6xl select-none">🐱</div>
        )}
        <span className="text-slate-500 font-bold text-sm mt-2">({currentItem.translation})</span>
      </div>

      {/* Options Cards */}
      <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
        {options.map((word) => (
          <button
            key={word}
            onClick={() => handleSelect(word)}
            className={`px-8 py-5 rounded-3xl font-black text-2xl md:text-3xl border-4 kid-shadow active:scale-95 transition-all touch-target-large ${
              selectedWord === word
                ? 'bg-amber-400 border-amber-500 text-amber-950'
                : 'bg-white border-indigo-200 text-indigo-900 hover:bg-indigo-50'
            }`}
          >
            {word}
          </button>
        ))}
      </div>

      <GameFeedback
        type={feedback}
        onNext={() => alert('Level berikutnya!')}
        onRetry={handleRetry}
      />
    </div>
  );
};
