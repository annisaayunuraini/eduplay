import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Home, Volume2 } from 'lucide-react';

export const GameLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-indigo-200 to-amber-100 flex flex-col select-none overflow-hidden">
      {/* Top Game Bar */}
      <header className="px-6 py-4 flex items-center justify-between z-30">
        <Link
          to="/game-center"
          className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white text-indigo-900 font-bold rounded-2xl shadow-md border-2 border-indigo-200 active:scale-95 transition-all text-sm md:text-base touch-target-large"
        >
          <Home className="w-6 h-6 text-indigo-600" />
          <span>Kembali ke Menu</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-3 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-2xl shadow-md border-2 border-amber-500 font-bold transition-all touch-target-large active:scale-95"
            title="Audio / Sound"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Game Screen */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 max-w-6xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};
