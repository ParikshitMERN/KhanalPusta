import { Test, TestingModule } from '@nestjs/testing';
import { GotrasService } from './gotras.service';

describe('GotrasService', () => {
  let service: GotrasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GotrasService],
    }).compile();

    service = module.get<GotrasService>(GotrasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
