import React, { useRef, useState } from 'react';
import { Instructions } from '../../shared/Instructions';
import { GameFeedback } from '../../shared/GameFeedback';
import { CanvasDrawing, CanvasDrawingRef } from '../../shared/CanvasDrawing';
import { Button } from '../../../../components/ui/Button';
import { RotateCcw, Check } from 'lucide-react';
import { TurnCallBanner } from '../../session-manager/TurnCallBanner';

export const TraceItGame: React.FC = () => {
  const canvasRef = useRef<CanvasDrawingRef | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'retry' | null>(null);

  // Initial letter: 'A'
  const targetChar = 'A';

  const handleClear = () => {
    canvasRef.current?.clearCanvas();
  };

  const handleFinish = () => {
    setFeedback('success');
  };

  return (
    <div className="w-full flex flex-col items-center">
      <TurnCallBanner />

      <div className="w-full flex justify-between items-center mb-4 max-w-3xl">
        <Instructions
          title="Tebalkan Huruf dan Angka"
          instructionText={`Tebalkan pola huruf ${targetChar} menggunakan jari atau stylus!`}
        />
      </div>

      <div className="my-4">
        <CanvasDrawing
          ref={canvasRef}
          width={400}
          height={400}
          guideCharacter={targetChar}
          strokeColor="#059669"
          lineWidth={18}
        />
      </div>

      <div className="flex gap-4 mt-6">
        <Button variant="secondary" size="lg" onClick={handleClear} className="gap-2">
          <RotateCcw className="w-5 h-5" />
          <span>Hapus</span>
        </Button>

        <Button variant="kid" size="kid-xl" onClick={handleFinish} className="gap-2">
          <Check className="w-6 h-6" />
          <span>Periksa Hasil</span>
        </Button>
      </div>

      <GameFeedback
        type={feedback}
        message="Bagus sekali! Pola huruf berhasil ditebalkan dengan rapi!"
        onNext={() => alert('Lanjut ke huruf/angka berikutnya!')}
        onRetry={handleClear}
      />
    </div>
  );
};
