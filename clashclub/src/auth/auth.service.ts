// // import { Injectable, UnauthorizedException } from '@nestjs/common';
// // import { InjectRepository } from '@nestjs/typeorm';
// // import { Repository } from 'typeorm';
// // import * as bcrypt from 'bcrypt';
// // import { JwtService } from '@nestjs/jwt';

// // import { User } from 'src/user/user.entity';
// // import { LoginDto } from './dto/auth.dto';

// // @Injectable()
// // export class AuthService {
// //   constructor(
// //     @InjectRepository(User)
// //     private usersRepo: Repository<User>,
// //     private jwtService: JwtService,
// //   ) {}

// //   async login(loginDto: LoginDto) {
// //     const { identifier, password } = loginDto;

// //     const user = await this.usersRepo.findOne({
// //       where: [
// //         { email: identifier },
// //         { username: identifier },
// //         { phone: identifier },
// //       ],
// //     });

// //     if (!user) {
// //       throw new UnauthorizedException('Invalid credentials');
// //     }

// //     console.log('Checking password', {
// //       plainPassword: loginDto.password,
// //       hashedPassword: user?.password,
// //     });

// //     const passwordMatch = await bcrypt.compare(password, user.password);
// //     if (!passwordMatch) {
// //       throw new UnauthorizedException('Invalid credentials');
// //     }

// //     const payload = {
// //       sub: user.id,
// //       role: user.role,
// //     };

// //     const token = this.jwtService.sign(payload);

// //     return {
// //       token,
// //       user: {
// //         id: user.id,
// //         username: user.username,
// //         role: user.role,
// //       },
// //     };
// //   }
// // }

// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import * as bcrypt from 'bcrypt';
// import { JwtService } from '@nestjs/jwt';

// import { User } from 'src/user/user.entity';
// import { LoginDto } from './dto/auth.dto';

// @Injectable()
// export class AuthService {
//   constructor(
//     @InjectRepository(User)
//     private usersRepo: Repository<User>,
//     private jwtService: JwtService,
//   ) {}

//   async login(loginDto: LoginDto) {
//     const { email, password } = loginDto;

//     const user = await this.usersRepo.findOne({
//       where: [{ email }],
//     });

//     if (!user) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     console.log('Checking password', {
//       plainPassword: loginDto.password,
//       hashedPassword: user?.password,
//     });

//     const passwordMatch = await bcrypt.compare(password, user.password);
//     if (!passwordMatch) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     const payload = {
//       sub: user.id,
//       role: user.role,
//     };

//     const token = this.jwtService.sign(payload);

//     return {
//       token,
//       user: {
//         id: user.id,
//         username: user.username,
//         role: user.role,
//       },
//     };
//   }
// }

import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user/user.entity';
import { LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // async login(loginDto: LoginDto) {
  //   const { email, password } = loginDto;

  //   const user = await this.usersRepo.findOne({
  //     where: { email },
  //   });

  //   if (!user) {
  //     throw new UnauthorizedException('Invalid credentials');
  //   }

  //   console.log('Checking password', {
  //     plainPassword: password,
  //     hashedPassword: user.password,
  //   });

  //   const passwordMatch = await bcrypt.compare(password, user.password);
  //   if (!passwordMatch) {
  //     throw new UnauthorizedException('Invalid credentials');
  //   }

  //   const payload = {
  //     sub: user.id,
  //     role: user.role,
  //   };

  //   const token = this.jwtService.sign(payload);

  //   return {
  //     token,
  //     user: {
  //       id: user.id,
  //       username: user.username,
  //       role: user.role,
  //     },
  //   };
  // }
  async login(loginDto: LoginDto) {
    console.log('LoginDto received:', loginDto);

    const user = await this.usersRepo.findOne({
      where: [{ email: loginDto.email }],
    });
    console.log('Found user:', user);

    if (!user) {
      console.log('User not found');
      throw new UnauthorizedException('Invalid credentials');
    }

    // user.password = await bcrypt.hash('Demo123@', 10);
    // console.log(user.password);
    const passwordMatch = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    console.log('Password match:', passwordMatch);

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  }
}
