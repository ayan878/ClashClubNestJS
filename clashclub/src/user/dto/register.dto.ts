import { IsNumber, IsPhoneNumber, IsString } from 'class-validator';

export class RegisterDto {
  @IsString()
  email: string;

  @IsPhoneNumber('IN')
  phone: string;

  @IsString()
  password: string;

  @IsString()
  invite: string;

  @IsNumber()
  otp: number;
}
