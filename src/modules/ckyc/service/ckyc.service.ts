import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { CkycDto } from '../dto/ckyc.dto';
import { CommonCkycResponse } from '../../../common/interfaces/common-ckyc.interface';
import { IciciCkycService } from '../../insurers/icici/ckyc/icici-ckyc.service';
import { RelianceCkycService } from '../../insurers/reliance/ckyc/reliance-ckyc.service';
import { SbiCkycService } from '../../insurers/sbi/ckyc/sbi-ckyc.service';
import { NewindiaCkycService } from '../../insurers/newindia/ckyc/newindia-ckyc.service';
import { ShriramCkycService } from '../../insurers/shriram/ckyc/shriram-ckyc.service';

@Injectable()
export class CkycService {
  private readonly logger = new Logger(CkycService.name);

  constructor(
    private readonly iciciCkyc: IciciCkycService,
    private readonly relianceCkyc: RelianceCkycService,
    private readonly sbiCkyc: SbiCkycService,
    private readonly newindiaCkyc: NewindiaCkycService,
    private readonly shriramCkyc: ShriramCkycService,
  ) {}

  async processCkyc(role: string, dto: CkycDto): Promise<CommonCkycResponse> {
    this.logger.log(`Processing CKYC for role: ${role}, idType: ${dto.idType}`);

    switch (role?.toUpperCase()) {
      case 'ICICI':
        return this.iciciCkyc.verify(dto);
      case 'RELIANCE':
        return this.relianceCkyc.verify(dto);
      case 'SBI':
        return this.sbiCkyc.verify(dto);
      case 'NEWINDIA':
        return this.newindiaCkyc.verify(dto);
      case 'SHRIRAM':
        return this.shriramCkyc.verify(dto);
      default:
        throw new BadRequestException(`Invalid insurer role: ${role}`);
    }
  }

  async processOvd(role: string, dto: any): Promise<CommonCkycResponse> {
    this.logger.log(`Processing OVD for role: ${role}`);

    if (role?.toUpperCase() === 'SBI') {
      return this.sbiCkyc.verifyOvd(dto);
    }
    throw new BadRequestException(`OVD not supported for role: ${role}`);
  }
}
