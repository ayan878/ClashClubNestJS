// database.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { createPool, Pool } from 'mysql2/promise';
import { User } from 'src/user/user.entity';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private pool: Pool;

  async onModuleInit() {
    this.pool = createPool({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'clashclub',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Test connection
    await this.pool.query('SELECT 1');
    console.log('Database connected');
  }

  getPool() {
    return this.pool;
  }
}
