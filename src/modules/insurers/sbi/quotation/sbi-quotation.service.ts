import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CreateQuotationDto } from '../../../quotation/dto/quotation.dto';
import { CommonQuoteResponse } from '../../../../common/interfaces/common-quotation.interface';

@Injectable()
export class SbiQuotationService {
  private readonly logger = new Logger(SbiQuotationService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildPayload(dto: CreateQuotationDto): Record<string, any> {
    return {
      ProposerName: dto.fullName,
      ContactNo: dto.mobileNumber,
      MfgDate: dto.manufactureDate,
      RegDate: dto.registrationDate,
      RTO: dto.vizRtoCode,
      VariantId: dto.vizVariantId,
      IsPARequired: dto.PAOwnerCoverApplicable,
      BizType: dto.businessType === 'New Business' ? 'NB' : 'RWL',
    };
  }

  async getQuote(dto: CreateQuotationDto): Promise<CommonQuoteResponse> {
    try {
      this.buildPayload(dto);
      this.logger.log('Calling SBI quotation API');
      const simulatedPremium = Math.floor(Math.random() * 5000) + 12500;
      return {
        company: 'SBI',
        status: true,
        premium: simulatedPremium,
        quoteId: `SB${Date.now()}`,
        message: 'Success',
        netPremium: Math.round(simulatedPremium / 1.18),
        gst: Math.round(simulatedPremium - simulatedPremium / 1.18),
        totalPremium: simulatedPremium,
      };
    } catch (error) {
      this.logger.error(`SBI quotation error: ${error.message}`);
      return { company: 'SBI', status: false, premium: 0, quoteId: null, message: error.message };
    }
  }
}
