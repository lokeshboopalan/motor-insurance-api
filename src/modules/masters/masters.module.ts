import { Module } from '@nestjs/common';
import { MastersController } from './controller/masters.controller';
import { MastersService } from './service/masters.service';

@Module({
  controllers: [MastersController],
  providers: [MastersService],
  exports: [MastersService],
})
export class MastersModule {}
