import { create } from 'zustand';
import { GameMode, StudentParticipant } from '../../../types';

export interface GameSessionStore {
  sessionId: string | null;
  gameSlug: string | null;
  mode: GameMode;
  participants: StudentParticipant[];
  currentTurnIndex: number;
  isTurnReady: boolean; // Child touched "Play" button
  teams: { id: string; name: string; score: number }[];

  // Actions
  initSession: (sessionId: string, gameSlug: string, mode: GameMode, participants: StudentParticipant[]) => void;
  confirmTurnStart: () => void;
  nextTurn: () => void;
  recordParticipantScore: (participantIndex: number, score: number) => void;
  resetSession: () => void;
}

export const useGameSession = create<GameSessionStore>((set) => ({
  sessionId: null,
  gameSlug: null,
  mode: 'INDIVIDUAL',
  participants: [
    {
      student: { id: 'sample-1', fullName: 'Ahmad Faiz', nickname: 'Faiz' },
      turnOrder: 1,
      hasPlayed: false,
      score: 0,
    },
    {
      student: { id: 'sample-2', fullName: 'Aisyah Putri', nickname: 'Aisyah' },
      turnOrder: 2,
      hasPlayed: false,
      score: 0,
    },
  ],
  currentTurnIndex: 0,
  isTurnReady: false,
  teams: [
    { id: 'team-red', name: 'Tim Merah', score: 0 },
    { id: 'team-blue', name: 'Tim Biru', score: 0 },
  ],

  initSession: (sessionId, gameSlug, mode, participants) =>
    set({
      sessionId,
      gameSlug,
      mode,
      participants,
      currentTurnIndex: 0,
      isTurnReady: false,
    }),

  confirmTurnStart: () => set({ isTurnReady: true }),

  nextTurn: () =>
    set((state) => {
      const nextIndex = state.currentTurnIndex + 1;
      return {
        currentTurnIndex: nextIndex < state.participants.length ? nextIndex : state.currentTurnIndex,
        isTurnReady: false,
      };
    }),

  recordParticipantScore: (participantIndex, score) =>
    set((state) => {
      const updated = [...state.participants];
      if (updated[participantIndex]) {
        updated[participantIndex].score += score;
        updated[participantIndex].hasPlayed = true;
      }
      return { participants: updated };
    }),

  resetSession: () =>
    set({
      sessionId: null,
      gameSlug: null,
      currentTurnIndex: 0,
      isTurnReady: false,
    }),
}));
