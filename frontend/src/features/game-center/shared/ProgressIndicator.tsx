import React from 'react';
import { Star } from 'lucide-react';

export interface ProgressIndicatorProps {
  currentLevel: number;
  totalLevels: number;
  starsEarned?: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentLevel,
  totalLevels,
  starsEarned = 0,
}) => {
  return (
    <div className="flex items-center gap-4 bg-white/90 px-4 py-2 rounded-2xl shadow border-2 border-amber-200">
      <div className="text-sm md:text-base font-black text-amber-900">
        Level {currentLevel}/{totalLevels}
      </div>

      <div className="flex items-center gap-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <Star
            key={i}
            className={`w-6 h-6 ${
              i < starsEarned
                ? 'fill-amber-400 text-amber-500 animate-pulse'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
