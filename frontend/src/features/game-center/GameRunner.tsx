import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getRegisteredGame } from './game.registry';

export const GameRunner: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) {
    return <Navigate to="/game-center" replace />;
  }

  const registered = getRegisteredGame(slug);

  if (!registered) {
    return (
      <div className="text-center p-8 bg-white rounded-3xl border-4 border-rose-300">
        <h2 className="text-2xl font-black text-rose-800">Game Tidak Ditemukan</h2>
        <p className="text-slate-600 mt-2 font-medium">
          Modul permainan dengan slug &quot;{slug}&quot; belum terdaftar di Game Registry.
        </p>
      </div>
    );
  }

  const GameComponent = registered.component;

  return <GameComponent />;
};
