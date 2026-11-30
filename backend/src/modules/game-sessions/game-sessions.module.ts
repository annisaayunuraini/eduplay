import { Module, Injectable, Controller, Get, Post, Body } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

export interface CreateSessionDto {
  schoolId: string;
  gameSlug: string;
  classId?: string;
  mode: 'INDIVIDUAL' | 'COOPERATIVE' | 'TEAM_BATTLE';
}

@Injectable()
export class GameSessionsService {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(dto: CreateSessionDto) {
    return {
      sessionId: `mock-session-${Date.now()}`,
      status: 'SCHEDULED',
      mode: dto.mode,
      gameSlug: dto.gameSlug,
      createdAt: new Date().toISOString(),
    };
  }

  async getSessionState(sessionId: string) {
    return {
      sessionId,
      status: 'IN_PROGRESS',
      currentTurnParticipant: null,
      message: 'Game session manager active.',
    };
  }
}

@Controller('game-sessions')
export class GameSessionsController {
  constructor(private readonly sessionsService: GameSessionsService) {}

  @Post()
  async create(@Body() dto: CreateSessionDto) {
    return this.sessionsService.createSession(dto);
  }

  @Get(':id')
  async findOne() {
    return this.sessionsService.getSessionState('sample-id');
  }
}

@Module({
  controllers: [GameSessionsController],
  providers: [GameSessionsService],
  exports: [GameSessionsService],
})
export class GameSessionsModule {}
