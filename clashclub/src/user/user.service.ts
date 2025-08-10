import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService,
  ) {}

  async findAll() {
    return this.userRepo.find();
  }

  async register(
    email: string,
    phone: string,
    password: string,
    invite?: string,
    otp?: number,
  ): Promise<{ token: string } | null> {
    const hashedPassword = await bcrypt.hash(password, 10);

    const registerQuery = `
    INSERT INTO users (email, phone, password, plain_password, invite, otp)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

    try {
      // 1. Insert the user into the database
      const [result]: any = await this.databaseService
        .getPool()
        .query(registerQuery, [
          email,
          phone,
          hashedPassword,
          password,
          invite || '0',
          otp || 0,
        ]);

      // 2. Get the inserted user ID
      const userId = result.id_user;

      // 3. Optionally retrieve full user record (e.g., for role, verification status)
      const [rows]: any = await this.databaseService
        .getPool()
        .query('SELECT * FROM users WHERE id = ?', [userId]);

      const user = rows[0];

      if (!user) {
        throw new Error('User not found after registration.');
      }

      // 4. Generate JWT
      const payload = {
        sub: user.id, // Use user ID as the unique identifier
        email: user.email, // Optional, included for context
      };

      const token = this.jwtService.sign(payload);

      // 5. Return token
      return { token };
    } catch (error) {
      console.error('Register failed:', error);
      return null;
    }
  }
}
