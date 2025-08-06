import { IsNumber, IsString } from 'class-validator';

export class WingoBetDto {
  @IsNumber()
  duration: number;

  @IsNumber()
  betNumber: number;

  @IsNumber()
  totalAmount: number;

  @IsString()
  userId: string;

  @IsString()
  period: string;
}
