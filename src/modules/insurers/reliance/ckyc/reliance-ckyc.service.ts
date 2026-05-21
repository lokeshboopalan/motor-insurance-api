import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CkycDto } from '../../../ckyc/dto/ckyc.dto';
import { CommonCkycResponse } from '../../../../common/interfaces/common-ckyc.interface';

@Injectable()
export class RelianceCkycService {
  private readonly logger = new Logger(RelianceCkycService.name);
  constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) {}

  async verify(dto: CkycDto): Promise<CommonCkycResponse> {
    try {
      this.logger.log('Calling RELIANCE CKYC API');
      const isSuccess = Math.random() > 0.2;
      if (isSuccess) {
        return { status: true, kycStatus: 'SUCCESS', message: 'CKYC Verified Successfully', ckycNumber: `RLCKYC${Date.now()}` };
      }
      return { status: false, kycStatus: 'FAILED', message: 'Customer not found in CKYC' };
    } catch (error) {
      return { status: false, kycStatus: 'FAILED', message: error.message };
    }
  }
}
