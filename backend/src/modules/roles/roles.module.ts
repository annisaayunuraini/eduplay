import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async getSupportedRoles() {
    return ['ROOT', 'SCHOOL_ADMIN', 'TEACHER', 'STUDENT', 'PARENT'];
  }
}

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  async getRoles() {
    return this.rolesService.getSupportedRoles();
  }
}

@Module({
  controllers: [RolesController],
  providers: [RolesService],
  exports: [RolesService],
})
export class RolesModule {}
