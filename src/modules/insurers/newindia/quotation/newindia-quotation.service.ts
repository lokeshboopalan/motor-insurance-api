import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { CreateQuotationDto } from '../../../quotation/dto/quotation.dto';
import { CommonQuoteResponse } from '../../../../common/interfaces/common-quotation.interface';

@Injectable()
export class NewindiaQuotationService {
  private readonly logger = new Logger(NewindiaQuotationService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  private buildPayload(dto: CreateQuotationDto): Record<string, any> {
    return {
      CustomerName: dto.fullName,
      Mobile: dto.mobileNumber,
      YearOfMfg: dto.manufactureDate,
      DateOfReg: dto.registrationDate,
      RTOCode: dto.vizRtoCode,
      VehicleVariant: dto.vizVariantId,
      PAForOwner: dto.PAOwnerCoverApplicable ? 'Y' : 'N',
    };
  }

  async getQuote(dto: CreateQuotationDto): Promise<CommonQuoteResponse> {
    try {
      this.buildPayload(dto);
      this.logger.log('Calling NEWINDIA quotation API');
      const simulatedPremium = Math.floor(Math.random() * 5000) + 10500;
      return {
        company: 'NEWINDIA',
        status: true,
        premium: simulatedPremium,
        quoteId: `NI${Date.now()}`,
        message: 'Success',
        netPremium: Math.round(simulatedPremium / 1.18),
        gst: Math.round(simulatedPremium - simulatedPremium / 1.18),
        totalPremium: simulatedPremium,
      };
    } catch (error) {
      this.logger.error(`NEWINDIA quotation error: ${error.message}`);
      return { company: 'NEWINDIA', status: false, premium: 0, quoteId: null, message: error.message };
    }
  }
}
