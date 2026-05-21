import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CkycDto } from '../../../ckyc/dto/ckyc.dto';
import { CommonCkycResponse } from '../../../../common/interfaces/common-ckyc.interface';

@Injectable()
export class SbiCkycService {
  private readonly logger = new Logger(SbiCkycService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildCkycPayload(dto: CkycDto): Record<string, any> {
    return {
      PAN: dto.panNo || dto.idNum,
      AadhaarLastFour: dto.lastFourDigitsOfAadhaar,
      DOB: dto.dob,
      Name: dto.fullName,
      Mobile: dto.mobileNo,
      Gender: dto.gender,
      Email: dto.email,
      QuoteNo: dto.quotationNumber,
    };
  }

  private buildOvdPayload(dto: any): Record<string, any> {
    return {
      DocumentType: dto.ovd?.documentType,
      DocumentNumber: dto.ovd?.AADHAAR,
      CustomerName: dto.fullName,
      DOB: dto.DateOfBirth,
      Gender: dto.gender,
      Mobile: dto.mobileNo,
      Email: dto.email,
      QuoteNo: dto.quotationNumber,
    };
  }

  async verify(dto: CkycDto): Promise<CommonCkycResponse> {
    try {
      this.logger.log('Calling SBI CKYC API (PAN/Aadhaar)');
      const payload = this.buildCkycPayload(dto);

      // Replace with actual API call:
      const url = `${this.configService.get('SBI_BASE_URL')}/ckyc/verify`;
      const response = await firstValueFrom(this.httpService.post(url, payload));

      // Simulated: SBI fails 40% of the time (triggers OVD fallback from service layer)
      const isSuccess = Math.random() > 0.4;
      if (isSuccess) {
        return { status: true, kycStatus: 'SUCCESS', message: 'CKYC Verified Successfully', ckycNumber: `SBICKYC${Date.now()}` };
      }

      // SBI auto-fallback to OVD
      this.logger.warn('SBI CKYC failed, attempting OVD fallback...');
      return this.verifyOvd({ ...dto, ovd: { documentType: 'AADHAAR', documentName: 'AADHAAR', AADHAAR: dto.aadharNo }, DateOfBirth: dto.dob });
    } catch (error) {
      this.logger.error(`SBI CKYC error: ${error.message}`);
      return { status: false, kycStatus: 'FAILED', message: error.message };
    }
  }

  async verifyOvd(dto: any): Promise<CommonCkycResponse> {
    try {
      this.logger.log('Calling SBI OVD API');
      const payload = this.buildOvdPayload(dto);

      // Replace with actual API call:
      const url = `${this.configService.get('SBI_BASE_URL')}/ovd/verify`;
      const response = await firstValueFrom(this.httpService.post(url, payload));

      const isSuccess = Math.random() > 0.1;
      if (isSuccess) {
        return { status: true, kycStatus: 'SUCCESS', message: 'Document verified successfully', verificationType: 'OVD' };
      }
      return { status: false, kycStatus: 'FAILED', message: 'OVD verification failed', verificationType: 'OVD' };
    } catch (error) {
      this.logger.error(`SBI OVD error: ${error.message}`);
      return { status: false, kycStatus: 'FAILED', message: error.message, verificationType: 'OVD' };
    }
  }
}
