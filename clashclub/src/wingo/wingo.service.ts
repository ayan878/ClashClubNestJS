import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { RowDataPacket } from 'mysql2';
import { Server, Socket } from 'socket.io';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class WingoService {
  private timers: Record<
    number,
    { period: string; bettors: Set<string>; startTime: number }
  > = {};
  private io: Server | null = null;
  private durations = [30, 60, 180, 300];
  private periodCounter = 0;

  constructor(private readonly databaseService: DatabaseService) {
    console.log('WingoService initialized');
    this.durations.forEach((duration) => {
      console.log(`🎮 Initializing game for ${duration}s`);
      this.initializeTimer(duration);
    });
    console.log('Timers initialized:', this.timers);
  }

  setSocketServer(io: Server) {
    this.io = io;
    console.log('Socket server set in WingoService');
  }

  sendInitialStateToClient(socket: Socket) {
    this.durations.forEach((duration) => {
      const timer = this.timers[duration];
      if (timer) {
        socket.emit('timer_start', {
          duration,
          period: timer.period,
          startTime: timer.startTime,
        });
        console.log(
          `Sent timer_start to ${socket.id} [${duration}s] period=${timer.period}`,
        );
      }
    });
  }

  private initializeTimer(duration: number) {
    const period = this.generatePeriod();
    const startTime = Date.now();
    this.timers[duration] = { period, bettors: new Set<string>(), startTime };
    console.log(`Timer initialized for ${duration}s:`, this.timers[duration]);
  }

  @Cron('*/30 * * * * *')
  async handle30Sec() {
    await this.endRound(30);
    this.startNewRound(30);
  }
  @Cron('0 */1 * * * *')
  async handle1Min() {
    await this.endRound(60);
    this.startNewRound(60);
  }
  @Cron('0 */3 * * * *')
  async handle3Min() {
    await this.endRound(180);
    this.startNewRound(180);
  }

  @Cron('0 */5 * * * *')
  async handle5Min() {
    await this.endRound(300);
    this.startNewRound(300);
  }

  private startNewRound(duration: number) {
    if (!this.io) {
      console.warn(`Socket server not ready for ${duration}s`);
      return;
    }
    const period = this.generatePeriod();
    const startTime = Date.now();
    this.timers[duration] = { period, bettors: new Set<string>(), startTime };
    console.log(`🚀 New round started: ${duration}s period=${period}`);
    this.io.emit('timer_start', { duration, period, startTime });
  }

  private async endRound(duration: number) {
    const timer = this.timers[duration];
    if (!timer) {
      console.warn('No active timer for', duration);
      return;
    }
    const period = timer.period;
    const result = this.generateResult();

    try {
      await this.databaseService
        .getPool()
        .query(
          'INSERT INTO wingo (game, period, result, status, time) VALUES (?, ?, ?, ?, ?)',
          [
            `Wingo-${duration === 30 ? '30Sec' : duration / 60 + 'Min'}`,
            period,
            result.number,
            1,
            new Date(),
          ],
        );
      console.log(
        `✅ Round completed: ${duration}s period=${period} result=${result.number}`,
      );
      timer.bettors.forEach((userId) => {
        this.io?.to(userId).emit('wingo_result', {
          game: duration,
          period,
          ...result,
        });
      });
    } catch (err) {
      console.error('Error saving result:', err);
    }
  }

  private generatePeriod(): string {
    const now = new Date();
    return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(this.periodCounter++).padStart(2, '0')}`;
  }

  private generateResult() {
    const number = Math.floor(Math.random() * 10);
    const color =
      number === 0 || number === 5
        ? 'Violet'
        : number % 2 === 0
          ? 'Red'
          : 'Green';
    const size = number > 4 ? 'Big' : 'Small';
    return { number, color, size };
  }

  getCurrentTimer(duration: number) {
    return this.timers[duration];
  }

  // async addBet(
  //   duration: number,
  //   betNumber: number,
  //   userId: string,
  //   period: string,
  //   totalAmount: number,
  // ) {
  //   const timer = this.timers[duration];
  //   const time = new Date();
  //   const game = `Wingo-${duration === 30 ? '30Sec' : duration / 60 + 'Min'}`;
  //   const taxAmount = 0.18 * totalAmount;
  //   const betAmount = totalAmount - taxAmount;

  //   if (timer && timer.period === period) {
  //     timer.bettors.add(userId);
  //     const sql = `INSERT INTO wingo_bets
  // (game, period, number, betAmount, taxAmount, totalAmount, status, time)
  // VALUES (?, ?, ?, ?, ?, ?, 1, ?)`;

  //     try {
  //       await this.databaseService
  //         .getPool()
  //         .execute(sql, [
  //           game,
  //           period,
  //           betNumber,
  //           betAmount,
  //           taxAmount,
  //           totalAmount,
  //           time,
  //         ]);

  //       console.log('✅ Insert result:');
  //     } catch (err) {
  //       console.error('❌ Failed to insert bet:', err);
  //     }
  //     console.log(`💰 Bet registered: ${userId} on ${duration}s / ${period}`);
  //   } else {
  //     console.warn(`⛔ Invalid bet by ${userId} for ${duration}s / ${period}`);
  //   }
  // }

  // src/wingo/wingo.service.ts
  async addBet(
    duration: number,
    betNumber: number,
    userId: string,
    period: string,
    totalAmount: number,
  ): Promise<boolean> {
    const timer = this.timers[duration];
    const time = new Date();
    const game = `Wingo-${duration === 30 ? '30Sec' : duration / 60 + 'Min'}`;
    const taxAmount = 0.18 * totalAmount;
    const betAmount = totalAmount - taxAmount;

    if (timer && timer.period === period) {
      timer.bettors.add(userId);

      const sql = `
      INSERT INTO wingo_bets 
      (game, period, number, betAmount, taxAmount, totalAmount, status, time)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `;

      try {
        await this.databaseService
          .getPool()
          .execute(sql, [
            game,
            period,
            betNumber,
            betAmount,
            taxAmount,
            totalAmount,
            time,
          ]);
        console.log(`💰 Bet registered: ${userId} on ${duration}s / ${period}`);
        return true;
      } catch (err) {
        console.error('❌ Failed to insert bet:', err);
        return false;
      }
    } else {
      console.warn(`⛔ Invalid bet by ${userId} for ${duration}s / ${period}`);
      return false;
    }
  }

  async getWingoHistory(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ history: any[]; totalPages: number }> {
    const offset = (page - 1) * limit;

    const [history] = await this.databaseService
      .getPool()
      .query<
        RowDataPacket[]
      >('SELECT * FROM wingo ORDER BY time DESC LIMIT ? OFFSET ?', [limit, offset]);

    const [[{ count }]] = await this.databaseService
      .getPool()
      .query<RowDataPacket[]>('SELECT COUNT(*) as count FROM wingo');

    const totalPages = Math.ceil(count / limit);

    return { history, totalPages };
  }
}
