import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

@Injectable()
export class SubjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async getInitialSubjects() {
    return [
      { code: 'MATH', name: 'Matematika', stages: ['TK', 'SD', 'SMP'] },
      { code: 'ENG', name: 'Bahasa Inggris', stages: ['TK', 'SD', 'SMP'] },
      { code: 'IPAS', name: 'IPAS', stages: ['SD', 'SMP'] },
    ];
  }
}

@Controller('subjects')
export class SubjectsController {
  constructor(private readonly subjectsService: SubjectsService) {}

  @Get()
  async getSubjects() {
    return this.subjectsService.getInitialSubjects();
  }
}

@Module({
  controllers: [SubjectsController],
  providers: [SubjectsService],
  exports: [SubjectsService],
})
export class SubjectsModule {}
