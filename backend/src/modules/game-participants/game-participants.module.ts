import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

@Injectable()
export class GameParticipantsService {
  constructor(private readonly prisma: PrismaService) {}

  async listParticipants(sessionId: string) {
    return { sessionId, participants: [] };
  }
}

@Controller('game-participants')
export class GameParticipantsController {
  constructor(private readonly service: GameParticipantsService) {}

  @Get()
  async getParticipants() {
    return this.service.listParticipants('active');
  }
}

@Module({
  controllers: [GameParticipantsController],
  providers: [GameParticipantsService],
  exports: [GameParticipantsService],
})
export class GameParticipantsModule {}
