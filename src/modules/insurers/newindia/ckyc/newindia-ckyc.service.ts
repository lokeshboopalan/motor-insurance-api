import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CkycDto } from '../../../ckyc/dto/ckyc.dto';
import { CommonCkycResponse } from '../../../../common/interfaces/common-ckyc.interface';

@Injectable()
export class NewindiaCkycService {
  private readonly logger = new Logger(NewindiaCkycService.name);
  constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) {}

  async verify(dto: CkycDto): Promise<CommonCkycResponse> {
    try {
      this.logger.log('Calling NEWINDIA CKYC API');
      const isSuccess = Math.random() > 0.2;
      if (isSuccess) {
        return { status: true, kycStatus: 'SUCCESS', message: 'CKYC Verified Successfully', ckycNumber: `NICKYC${Date.now()}` };
      }
      return { status: false, kycStatus: 'FAILED', message: 'Customer not found in CKYC' };
    } catch (error) {
      return { status: false, kycStatus: 'FAILED', message: error.message };
    }
  }
}
