import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { CkycDto } from '../../../ckyc/dto/ckyc.dto';
import { CommonCkycResponse } from '../../../../common/interfaces/common-ckyc.interface';

@Injectable()
export class IciciCkycService {
  private readonly logger = new Logger(IciciCkycService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildPayload(dto: CkycDto): Record<string, any> {
    return {
      PAN: dto.panNo || dto.idNum,
      DOB: dto.dob,
      CustomerName: dto.fullName,
      Mobile: dto.mobileNo,
      Gender: dto.gender,
      Email: dto.email,
      QuoteNo: dto.quotationNumber,
    };
  }

  async verify(dto: CkycDto): Promise<CommonCkycResponse> {
    try {
      const payload = this.buildPayload(dto);
      this.logger.log('Calling ICICI CKYC API');

      // Replace with actual API call:
      const url = `${this.configService.get('ICICI_BASE_URL')}/ckyc/verify`;
      const response = await firstValueFrom(this.httpService.post(url, payload));

      // Simulated response
      const isSuccess = Math.random() > 0.2;
      if (isSuccess) {
        return {
          status: true,
          kycStatus: 'SUCCESS',
          message: 'CKYC Verified Successfully',
          ckycNumber: `ICKYC${Date.now()}`,
        };
      }
      return { status: false, kycStatus: 'FAILED', message: 'Customer not found in CKYC' };
    } catch (error) {
      this.logger.error(`ICICI CKYC error: ${error.message}`);
      return { status: false, kycStatus: 'FAILED', message: error.message };
    }
  }
}
