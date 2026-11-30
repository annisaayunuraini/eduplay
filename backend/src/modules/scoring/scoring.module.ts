import { Module, Injectable, Controller, Post, Body } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

export interface SubmitScoreDto {
  sessionId: string;
  studentId?: string;
  teamId?: string;
  score: number;
  accuracy?: number;
  durationSec?: number;
}

@Injectable()
export class ScoringService {
  constructor(private readonly prisma: PrismaService) {}

  async calculateAndSaveScore(dto: SubmitScoreDto) {
    return {
      success: true,
      recordedScore: dto.score,
      accuracy: dto.accuracy ?? 100,
      timestamp: new Date().toISOString(),
    };
  }
}

@Controller('scoring')
export class ScoringController {
  constructor(private readonly scoringService: ScoringService) {}

  @Post('submit')
  async submitScore(@Body() dto: SubmitScoreDto) {
    return this.scoringService.calculateAndSaveScore(dto);
  }
}

@Module({
  controllers: [ScoringController],
  providers: [ScoringService],
  exports: [ScoringService],
})
export class ScoringModule {}
