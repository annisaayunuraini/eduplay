import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

@Injectable()
export class LearningMaterialsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return { message: 'Learning Materials module active.' };
  }
}

@Controller('learning-materials')
export class LearningMaterialsController {
  constructor(private readonly service: LearningMaterialsService) {}

  @Get()
  async findAll() {
    return this.service.findAll();
  }
}

@Module({
  controllers: [LearningMaterialsController],
  providers: [LearningMaterialsService],
  exports: [LearningMaterialsService],
})
export class LearningMaterialsModule {}
