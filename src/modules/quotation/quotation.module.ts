import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { QuotationController } from './controller/quotation.controller';
import { QuotationService } from './service/quotation.service';
import { IciciQuotationService } from '../insurers/icici/quotation/icici-quotation.service';
import { RelianceQuotationService } from '../insurers/reliance/quotation/reliance-quotation.service';
import { SbiQuotationService } from '../insurers/sbi/quotation/sbi-quotation.service';
import { NewindiaQuotationService } from '../insurers/newindia/quotation/newindia-quotation.service';
import { ShriramQuotationService } from '../insurers/shriram/quotation/shriram-quotation.service';

@Module({
  imports: [HttpModule],
  controllers: [QuotationController],
  providers: [
    QuotationService,
    IciciQuotationService,
    RelianceQuotationService,
    SbiQuotationService,
    NewindiaQuotationService,
    ShriramQuotationService,
  ],
  exports: [QuotationService],
})
export class QuotationModule {}
