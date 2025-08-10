// export class LoginDto {
//   identifier: string; // can be username, email, or phone
//   password: string;
// }

import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;
}
