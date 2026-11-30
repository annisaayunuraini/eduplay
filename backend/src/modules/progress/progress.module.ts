import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

@Injectable()
export class ProgressService {
  constructor(private readonly prisma: PrismaService) {}

  async getStudentProgress(studentId: string) {
    return { studentId, masteryOverall: 0, completedMaterials: [] };
  }
}

@Controller('progress')
export class ProgressController {
  constructor(private readonly service: ProgressService) {}

  @Get()
  async getProgress() {
    return this.service.getStudentProgress('mock');
  }
}

@Module({
  controllers: [ProgressController],
  providers: [ProgressService],
  exports: [ProgressService],
})
export class ProgressModule {}
