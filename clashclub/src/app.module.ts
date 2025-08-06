import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduleModule } from '@nestjs/schedule';
import { WingoModule } from './wingo/wingo.module';

@Module({
  imports: [ScheduleModule.forRoot(), WingoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
