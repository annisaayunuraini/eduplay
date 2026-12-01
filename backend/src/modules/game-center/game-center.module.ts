import { Module, Injectable, Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';

export interface GameMetadata {
  slug: string;
  title: string;
  category: string;
  stage: 'TK' | 'SD' | 'SMP';
  description: string;
  supportedModes: ('INDIVIDUAL' | 'COOPERATIVE' | 'TEAM_BATTLE')[];
}

@Injectable()
export class GameCenterService {
  constructor(private readonly prisma: PrismaService) {}

  // Registered initial TK games catalog
  getKindergartenCatalog(): GameMetadata[] {
    return [
      {
        slug: 'number-ordering',
        title: 'Susun Angka',
        category: 'Matematika',
        stage: 'TK',
        description: 'Menyusun angka secara ascending, melengkapi angka yang hilang.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
      },
      {
        slug: 'picture-word-match',
        title: 'Pasangkan Gambar dan Kata',
        category: 'Bahasa Inggris',
        stage: 'TK',
        description: 'Mencocokkan gambar objek dengan kosakata Bahasa Inggris yang sesuai.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
      },
      {
        slug: 'guided-writing',
        title: 'Belajar Menulis',
        category: 'Matematika dan Huruf Arab',
        stage: 'TK',
        description: 'Berlatih menulis angka 1-10 dan huruf Arab dengan panduan tracing.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE'],
      },
      {
        slug: 'sort-it',
        title: 'Kelompokkan Benda',
        category: 'Matematika dan Kategori',
        stage: 'TK',
        description: 'Mengelompokkan objek berdasarkan warna, bentuk, atau kategori.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
      },
      {
        slug: 'trace-it',
        title: 'Tebalkan Huruf dan Angka',
        category: 'Literasi dan Numerasi',
        stage: 'TK',
        description: 'Menebalkan huruf Latin A-Z dan angka 1-10 dengan touchscreen.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE'],
      },
      {
        slug: 'number-rush',
        title: 'Number Rush',
        category: 'Matematika',
        stage: 'TK',
        description: 'Menemukan dan menyentuh angka target dengan cepat sebelum waktu habis.',
        supportedModes: ['INDIVIDUAL', 'COOPERATIVE', 'TEAM_BATTLE'],
      },
    ];
  }
}

@Controller('game-center')
export class GameCenterController {
  constructor(private readonly gameCenterService: GameCenterService) {}

  @Get('catalog')
  getCatalog() {
    return this.gameCenterService.getKindergartenCatalog();
  }
}

@Module({
  controllers: [GameCenterController],
  providers: [GameCenterService],
  exports: [GameCenterService],
})
export class GameCenterModule {}
