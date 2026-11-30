export type RoleType = 'ROOT' | 'SCHOOL_ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';

export type EducationStage = 'TK' | 'SD' | 'SMP';

export type GameMode = 'INDIVIDUAL' | 'COOPERATIVE' | 'TEAM_BATTLE';

export type SessionStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface User {
  id: string;
  email?: string;
  username?: string;
  fullName: string;
  roles: RoleType[];
  avatarUrl?: string;
}

export interface School {
  id: string;
  code: string;
  name: string;
  stage: EducationStage;
}

export interface Student {
  id: string;
  fullName: string;
  nickname?: string;
  studentNumber?: string;
  connectionCode?: string;
  avatarAsset?: string;
}

export interface GameDefinition {
  slug: string;
  title: string;
  category: string;
  stage: EducationStage;
  description: string;
  supportedModes: GameMode[];
  thumbnailUrl?: string;
}

export interface GameSessionState {
  sessionId: string;
  gameSlug: string;
  mode: GameMode;
  status: SessionStatus;
  currentTurnIndex: number;
  participants: StudentParticipant[];
  scores: Record<string, number>;
}

export interface StudentParticipant {
  student: Student;
  teamId?: string;
  turnOrder: number;
  hasPlayed: boolean;
  score: number;
}
