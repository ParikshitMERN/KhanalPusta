import { Module } from '@nestjs/common';
import { GotrasController } from './gotras.controller';
import { GotrasService } from './gotras.service';

@Module({
  controllers: [GotrasController],
  providers: [GotrasService]
})
export class GotrasModule {}
