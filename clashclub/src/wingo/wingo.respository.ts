import { Injectable } from '@nestjs/common';
import { Pool } from 'mysql2/promise';

@Injectable()
export class WingoRepository {
  private pool: Pool;

  async saveResult(
    gameType: string,
    period: string,
    number: number,
    time: Date,
  ) {
    const sql = `INSERT INTO wingo (game, period, result, status, time) VALUES (?, ?, ?, 1, ?)`;
    const [result] = await this.pool.execute(sql, [
      gameType,
      period,
      number,
      time,
    ]);
    return result;
  }

  async fetchWingoGameHistory() {
    const sql = `SELECT * wingo`;
    const [history] = await this.pool.execute(sql);
    return history;
  }
}
