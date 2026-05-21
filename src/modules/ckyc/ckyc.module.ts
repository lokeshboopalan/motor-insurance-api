import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CkycController } from './controller/ckyc.controller';
import { CkycService } from './service/ckyc.service';
import { IciciCkycService } from '../insurers/icici/ckyc/icici-ckyc.service';
import { RelianceCkycService } from '../insurers/reliance/ckyc/reliance-ckyc.service';
import { SbiCkycService } from '../insurers/sbi/ckyc/sbi-ckyc.service';
import { NewindiaCkycService } from '../insurers/newindia/ckyc/newindia-ckyc.service';
import { ShriramCkycService } from '../insurers/shriram/ckyc/shriram-ckyc.service';

@Module({
  imports: [HttpModule],
  controllers: [CkycController],
  providers: [
    CkycService,
    IciciCkycService,
    RelianceCkycService,
    SbiCkycService,
    NewindiaCkycService,
    ShriramCkycService,
  ],
  exports: [CkycService],
})
export class CkycModule {}
