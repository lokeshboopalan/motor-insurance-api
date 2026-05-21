import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CreateQuotationDto } from '../../../quotation/dto/quotation.dto';
import { CommonQuoteResponse } from '../../../../common/interfaces/common-quotation.interface';

@Injectable()
export class ShriramQuotationService {
  private readonly logger = new Logger(ShriramQuotationService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildPayload(dto: CreateQuotationDto): Record<string, any> {
    return {
      insuredName: dto.fullName,
      phoneNumber: dto.mobileNumber,
      mfgDate: dto.manufactureDate,
      regDate: dto.registrationDate,
      rtoCode: dto.vizRtoCode,
      variantId: dto.vizVariantId,
      paOwnerDriver: dto.PAOwnerCoverApplicable,
    };
  }

  async getQuote(dto: CreateQuotationDto): Promise<CommonQuoteResponse> {
    try {
      this.buildPayload(dto);
      this.logger.log('Calling SHRIRAM quotation API');
      const simulatedPremium = Math.floor(Math.random() * 5000) + 11200;
      return {
        company: 'SHRIRAM',
        status: true,
        premium: simulatedPremium,
        quoteId: `SR${Date.now()}`,
        message: 'Success',
        netPremium: Math.round(simulatedPremium / 1.18),
        gst: Math.round(simulatedPremium - simulatedPremium / 1.18),
        totalPremium: simulatedPremium,
      };
    } catch (error) {
      this.logger.error(`SHRIRAM quotation error: ${error.message}`);
      return { company: 'SHRIRAM', status: false, premium: 0, quoteId: null, message: error.message };
    }
  }
}
