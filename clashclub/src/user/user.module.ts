// // src/user/user.module.ts
// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { UserService } from './user.service';
// import { UserController } from './user.controller';
// import { User } from './user.entity';

// @Module({
//   imports: [TypeOrmModule.forFeature([User])],
//   providers: [UserService],
//   controllers: [UserController],
//   exports: [UserService],
// })
// export class UserModule {}


// src/user/user.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt'; // ✅ add this
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from './user.entity';
import { DatabaseService } from '../database/database.service'; // ✅ add this import

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: 'ayan878',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [UserService, DatabaseService],
  controllers: [UserController],
  exports: [UserService],
})
export class UserModule {}
