import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

export interface GameFeedbackProps {
  type: 'success' | 'retry' | null;
  message?: string;
  onNext?: () => void;
  onRetry?: () => void;
}

export const GameFeedback: React.FC<GameFeedbackProps> = ({
  type,
  message,
  onNext,
  onRetry,
}) => {
  if (!type) return null;

  const isSuccess = type === 'success';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
      <div
        className={`max-w-md w-full p-8 rounded-3xl text-center shadow-2xl border-4 ${
          isSuccess
            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
            : 'bg-rose-50 border-rose-400 text-rose-950'
        }`}
      >
        <div className="flex justify-center mb-4">
          {isSuccess ? (
            <div className="bg-emerald-400 text-white p-4 rounded-full kid-shadow animate-bounce">
              <CheckCircle2 className="w-16 h-16" />
            </div>
          ) : (
            <div className="bg-rose-400 text-white p-4 rounded-full kid-shadow">
              <XCircle className="w-16 h-16" />
            </div>
          )}
        </div>

        <h3 className="text-2xl md:text-3xl font-black mb-2 flex items-center justify-center gap-2">
          {isSuccess ? (
            <>
              <Sparkles className="w-7 h-7 text-amber-500" />
              <span>Hebat Sekali!</span>
            </>
          ) : (
            <span>Ayo Coba Lagi!</span>
          )}
        </h3>

        <p className="text-lg font-bold text-slate-700 mb-6">
          {message || (isSuccess ? 'Jawabanmu benar!' : 'Jangan menyerah, kamu pasti bisa!')}
        </p>

        <div className="flex justify-center gap-4">
          {isSuccess && onNext && (
            <Button variant="kid" size="kid-xl" onClick={onNext}>
              Lanjut
            </Button>
          )}
          {!isSuccess && onRetry && (
            <Button variant="kid" size="kid-xl" onClick={onRetry}>
              Ulangi
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
