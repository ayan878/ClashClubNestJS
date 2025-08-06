// import { Module } from '@nestjs/common';
// import { WingoService } from './wingo.service';
// import { WingoGateway } from './wingo.gateway';

// @Module({
//   providers: [WingoService, WingoGateway],
//   exports: [WingoService],
// })
// export class WingoModule {}

import { Module } from '@nestjs/common';
import { WingoService } from './wingo.service';
import { WingoGateway } from './wingo.gateway';
import { DatabaseModule } from '../database/database.module';
import { WingoController } from './wingo.controller';

@Module({
  imports: [DatabaseModule],
  controllers: [WingoController],
  providers: [WingoService, WingoGateway],
  exports: [WingoService],
})
export class WingoModule {}
