import { IsString } from 'class-validator';

export class WingoHistoryDto {
  @IsString()
  limit: string;

  @IsString()
  page: string;
}
