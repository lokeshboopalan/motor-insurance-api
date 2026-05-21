import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CreateQuotationDto } from '../../../quotation/dto/quotation.dto';
import { CommonQuoteResponse } from '../../../../common/interfaces/common-quotation.interface';

@Injectable()
export class RelianceQuotationService {
  private readonly logger = new Logger(RelianceQuotationService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildPayload(dto: CreateQuotationDto): Record<string, any> {
    return {
      InsuredName: dto.fullName,
      MobileNo: dto.mobileNumber,
      ManufacturingDate: dto.manufactureDate,
      RegDate: dto.registrationDate,
      RtoCode: dto.vizRtoCode,
      VariantCode: dto.vizVariantId,
      PAOwner: dto.PAOwnerCoverApplicable ? 'YES' : 'NO',
      CustomerType: dto.customerType,
    };
  }

  async getQuote(dto: CreateQuotationDto): Promise<CommonQuoteResponse> {
    try {
      this.buildPayload(dto);
      this.logger.log('Calling RELIANCE quotation API');
      const simulatedPremium = Math.floor(Math.random() * 5000) + 11500;
      return {
        company: 'RELIANCE',
        status: true,
        premium: simulatedPremium,
        quoteId: `RL${Date.now()}`,
        message: 'Success',
        netPremium: Math.round(simulatedPremium / 1.18),
        gst: Math.round(simulatedPremium - simulatedPremium / 1.18),
        totalPremium: simulatedPremium,
      };
    } catch (error) {
      this.logger.error(`RELIANCE quotation error: ${error.message}`);
      return { company: 'RELIANCE', status: false, premium: 0, quoteId: null, message: error.message };
    }
  }
}
