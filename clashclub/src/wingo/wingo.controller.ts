import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { WingoService } from './wingo.service';
import { WingoBetDto } from './dto/wingo-bet.dto';

@Controller()
export class WingoController {
  constructor(private readonly wingoService: WingoService) {}

  //   @Post('wingo-bet')
  //   wingoBet(@Body() body: WingoBetDto) {
  //     const { duration, betNumber, totalAmount, userId, period } = body;

  //     return this.wingoService.addBet(
  //       duration,
  //       betNumber,
  //       userId,
  //       period,
  //       totalAmount,
  //     );
  //   }

  @Post('wingo-bet')
  async wingoBet(@Body() body: WingoBetDto) {
    const { duration, betNumber, userId, period, totalAmount } = body;

    const success = await this.wingoService.addBet(
      duration,
      betNumber,
      userId,
      period,
      totalAmount,
    );

    return {
      success,
      message: success ? 'Bet placed successfully' : 'Invalid bet details',
    };
  }

  @Get('wingo-history')
  async getWingoHistory(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = parseInt(page ?? '1', 10);
    const limitNumber = parseInt(limit ?? '10', 10);

    return this.wingoService.getWingoHistory(pageNumber, limitNumber);
  }
}
