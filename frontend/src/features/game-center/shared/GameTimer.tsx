import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export interface GameTimerProps {
  initialSeconds?: number;
  onTimeUp?: () => void;
  isRunning?: boolean;
}

export const GameTimer: React.FC<GameTimerProps> = ({
  initialSeconds = 60,
  onTimeUp,
  isRunning = true,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, secondsLeft, onTimeUp]);

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white/90 rounded-2xl shadow border-2 border-indigo-200 text-indigo-900 font-bold text-lg">
      <Clock className="w-5 h-5 text-indigo-600" />
      <span>{secondsLeft}s</span>
    </div>
  );
};
