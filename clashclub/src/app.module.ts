// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { ScheduleModule } from '@nestjs/schedule';
// import { WingoModule } from './wingo/wingo.module';
// import { AuthModule } from './auth/auth.module';
// import { UserModule } from './user/user.module';

// @Module({
//   imports: [ScheduleModule.forRoot(), WingoModule, AuthModule, UserModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- Import TypeOrmModule
import { User } from './user/user.entity'; // <-- Import User entity

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduleModule } from '@nestjs/schedule';
import { WingoModule } from './wingo/wingo.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    WingoModule,
    AuthModule,
    UserModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'clashclub',
      entities: [User],
      synchronize: true,
    }),
    // Remove TypeOrmModule.forFeature here; it belongs in UserModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
