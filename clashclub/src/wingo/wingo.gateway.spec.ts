import { Test, TestingModule } from '@nestjs/testing';
import { WingoGateway } from './wingo.gateway';

describe('WingoGateway', () => {
  let gateway: WingoGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WingoGateway],
    }).compile();

    gateway = module.get<WingoGateway>(WingoGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
