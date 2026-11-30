import React from 'react';
import { Volume2 } from 'lucide-react';

export interface InstructionsProps {
  title: string;
  instructionText: string;
  audioKey?: string;
}

export const Instructions: React.FC<InstructionsProps> = ({
  title,
  instructionText,
}) => {
  return (
    <div className="w-full max-w-2xl bg-white/95 backdrop-blur rounded-3xl p-4 md:p-6 shadow-xl border-4 border-amber-300 flex items-center justify-between mb-6">
      <div>
        <h3 className="text-xl md:text-2xl font-black text-amber-900">{title}</h3>
        <p className="text-base md:text-lg font-bold text-slate-700 mt-1">{instructionText}</p>
      </div>
      <button
        type="button"
        className="p-3 bg-amber-400 text-amber-950 rounded-2xl border-2 border-amber-500 shadow active:scale-95 transition-all touch-target-large ml-4 flex-shrink-0"
        title="Dengarkan Instruksi"
      >
        <Volume2 className="w-7 h-7" />
      </button>
    </div>
  );
};
