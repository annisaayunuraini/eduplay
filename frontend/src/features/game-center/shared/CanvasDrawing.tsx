import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';

export interface CanvasDrawingRef {
  clearCanvas: () => void;
  getCanvasData: () => string | null;
}

export interface CanvasDrawingProps {
  width?: number;
  height?: number;
  strokeColor?: string;
  lineWidth?: number;
  onStrokeEnd?: () => void;
  guideCharacter?: string;
}

export const CanvasDrawing = forwardRef<CanvasDrawingRef, CanvasDrawingProps>(
  (
    {
      width = 450,
      height = 450,
      strokeColor = '#2563eb',
      lineWidth = 14,
      onStrokeEnd,
      guideCharacter,
    },
    ref,
  ) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    useImperativeHandle(ref, () => ({
      clearCanvas: () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGuide(ctx);
      },
      getCanvasData: () => {
        return canvasRef.current ? canvasRef.current.toDataURL() : null;
      },
    }));

    const drawGuide = (ctx: CanvasRenderingContext2D) => {
      if (!guideCharacter) return;
      ctx.save();
      ctx.font = 'bold 220px sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(guideCharacter, width / 2, height / 2);
      ctx.restore();
    };

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        drawGuide(ctx);
      }
    }, [guideCharacter, width, height]);

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
      setIsDrawing(true);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      ctx.beginPath();
      ctx.moveTo(clientX - rect.left, clientY - rect.top);
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
      if (!isDrawing) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.lineTo(clientX - rect.left, clientY - rect.top);
      ctx.stroke();
    };

    const stopDrawing = () => {
      if (isDrawing) {
        setIsDrawing(false);
        onStrokeEnd?.();
      }
    };

    return (
      <div className="relative touch-none inline-block">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="border-4 border-dashed border-indigo-300 rounded-3xl bg-white shadow-inner cursor-crosshair touch-none"
        />
      </div>
    );
  },
);

CanvasDrawing.displayName = 'CanvasDrawing';
