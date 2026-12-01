import React from 'react';
import { GameDefinition } from '../../types';
import { NumberOrderingGame } from './kindergarten/number-ordering/NumberOrderingGame';
import { PictureWordMatchGame } from './kindergarten/picture-word-match/PictureWordMatchGame';
import { GuidedWritingGame } from './kindergarten/guided-writing/GuidedWritingGame';
import { SortItGame } from './kindergarten/sort-it/SortItGame';
import { TraceItGame } from './kindergarten/trace-it/TraceItGame';
import { NumberRushGame } from './kindergarten/number-rush/NumberRushGame';

export interface RegisteredGame {
  definition: GameDefinition;
  component: React.ComponentType;
}

export const GAME_REGISTRY: Record<string, RegisteredGame> = {
  'number-ordering': {
    definition: {
      slug: 'number-ordering',
      title: 'Susun Angka',
      category: 'Matematika',
      stage: 'TK',
      description: 'Menyusun angka secara berurutan dan melengkapi angka yang hilang.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
    },
    component: NumberOrderingGame,
  },
  'picture-word-match': {
    definition: {
      slug: 'picture-word-match',
      title: 'Pasangkan Gambar dan Kata',
      category: 'Bahasa Inggris',
      stage: 'TK',
      description: 'Mencocokkan gambar benda lucu dengan kosakata Bahasa Inggris.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
    },
    component: PictureWordMatchGame,
  },
  'guided-writing': {
    definition: {
      slug: 'guided-writing',
      title: 'Belajar Menulis',
      category: 'Matematika & Arab',
      stage: 'TK',
      description: 'Berlatih menulis pola angka 1-10 dan huruf Arab dengan stylus/jari.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE'],
    },
    component: GuidedWritingGame,
  },
  'sort-it': {
    definition: {
      slug: 'sort-it',
      title: 'Kelompokkan Benda',
      category: 'Matematika & Kategori',
      stage: 'TK',
      description: 'Mengelompokkan berbagai objek berdasarkan warna, bentuk, atau jenis.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
    },
    component: SortItGame,
  },
  'trace-it': {
    definition: {
      slug: 'trace-it',
      title: 'Tebalkan Huruf & Angka',
      category: 'Literasi & Numerasi',
      stage: 'TK',
      description: 'Menebalkan huruf Latin A-Z dan angka dengan panduan titik-titik.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE'],
    },
    component: TraceItGame,
  },
  'number-rush': {
    definition: {
      slug: 'number-rush',
      title: 'Number Rush',
      category: 'Matematika',
      stage: 'TK',
      description: 'Menemukan dan menyentuh angka target dengan cepat sebelum waktu habis.',
      supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
    },
    component: NumberRushGame,
  },
};

export function getRegisteredGame(slug: string): RegisteredGame | undefined {
  return GAME_REGISTRY[slug];
}

export function getAllRegisteredGames(): RegisteredGame[] {
  return Object.values(GAME_REGISTRY);
}
