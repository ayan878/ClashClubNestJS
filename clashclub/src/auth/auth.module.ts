import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // ✅ Needed for repository injection
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from 'src/user/user.entity'; // ✅ Import the User entity
import { UserModule } from 'src/user/user.module'; // ✅ (Optional) Import if you want to use UserService

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // ✅ Enables @InjectRepository(User)
    JwtModule.register({
      secret: 'ayan123',
      signOptions: { expiresIn: '60m' },
    }),
    UserModule, // ✅ Optional: only needed if using UserService from UserModule
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
