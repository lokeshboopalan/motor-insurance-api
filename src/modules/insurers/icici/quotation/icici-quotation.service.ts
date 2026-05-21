import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { CreateQuotationDto } from '../../../quotation/dto/quotation.dto';
import { CommonQuoteResponse } from '../../../../common/interfaces/common-quotation.interface';

@Injectable()
export class IciciQuotationService {
  private readonly logger = new Logger(IciciQuotationService.name);
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get('ICICI_BASE_URL', 'https://api.icicilombard.com');
  }

  private buildPayload(dto: CreateQuotationDto): Record<string, any> {
    return {
      ProductCode: 'PC',
      BusinessType: dto.businessType === 'New Business' ? 'NB' : 'RN',
      CustomerName: dto.fullName,
      MobileNumber: dto.mobileNumber,
      ManufactureDate: dto.manufactureDate,
      RegistrationDate: dto.registrationDate,
      RtoCode: dto.vizRtoCode,
      VariantId: dto.vizVariantId,
      PAOwnerCover: dto.PAOwnerCoverApplicable ? 'Y' : 'N',
      CustomerType: dto.customerType === 'individual' ? 'I' : 'C',
    };
  }

  async getQuote(dto: CreateQuotationDto): Promise<CommonQuoteResponse> {
    try {
      const payload = this.buildPayload(dto);
      this.logger.log('Calling ICICI quotation API');

      // Simulated response - replace with real API call
      const response = await firstValueFrom(
        this.httpService.post(`${this.baseUrl}/motor/quotation`, payload, {
          headers: { Authorization: `Bearer ${this.configService.get('ICICI_API_KEY')}` }
        })
      );

      // Simulated success response
      const simulatedPremium = Math.floor(Math.random() * 5000) + 12000;
      return {
        company: 'ICICI',
        status: true,
        premium: simulatedPremium,
        quoteId: `IC${Date.now()}`,
        message: 'Success',
        netPremium: Math.round(simulatedPremium / 1.18),
        gst: Math.round(simulatedPremium - simulatedPremium / 1.18),
        totalPremium: simulatedPremium,
      };
    } catch (error) {
      this.logger.error(`ICICI quotation error: ${error.message}`);
      return {
        company: 'ICICI',
        status: false,
        premium: 0,
        quoteId: null,
        message: error.message || 'ICICI API Error',
      };
    }
  }
}
