import { Body, Controller, Post } from '@nestjs/common';
;
import { UserService } from './user.service';
import { RegisterDto } from './dto/register.dto';

@Controller()
export class UserController {
  // Fix: add 'private readonly' and proper constructor syntax
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const { email, phone, password, invite, otp } = body;

    // Assuming userService.register returns a boolean or something truthy
    const success = await this.userService.register(
      email,
      phone,
      password,
      invite,
      otp,
    );

    return {
      response: success,
      message: success ? 'Register successfully' : 'Register failed!',
    };
  }
}
