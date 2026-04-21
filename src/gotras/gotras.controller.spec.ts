import { Test, TestingModule } from '@nestjs/testing';
import { GotrasController } from './gotras.controller';

describe('GotrasController', () => {
  let controller: GotrasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GotrasController],
    }).compile();

    controller = module.get<GotrasController>(GotrasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
