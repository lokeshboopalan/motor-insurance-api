import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { QuotationModule } from './modules/quotation/quotation.module';
import { CkycModule } from './modules/ckyc/ckyc.module';
import { MastersModule } from './modules/masters/masters.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    QuotationModule,
    CkycModule,
    MastersModule,
  ],
})
export class AppModule {}
