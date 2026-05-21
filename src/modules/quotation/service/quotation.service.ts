import { Injectable, Logger } from '@nestjs/common';
import { CreateQuotationDto } from '../dto/quotation.dto';
import { CommonQuoteResponse } from '../../../common/interfaces/common-quotation.interface';
import { IciciQuotationService } from '../../insurers/icici/quotation/icici-quotation.service';
import { RelianceQuotationService } from '../../insurers/reliance/quotation/reliance-quotation.service';
import { SbiQuotationService } from '../../insurers/sbi/quotation/sbi-quotation.service';
import { NewindiaQuotationService } from '../../insurers/newindia/quotation/newindia-quotation.service';
import { ShriramQuotationService } from '../../insurers/shriram/quotation/shriram-quotation.service';

@Injectable()
export class QuotationService {
  private readonly logger = new Logger(QuotationService.name);

  constructor(
    private readonly iciciQuotation: IciciQuotationService,
    private readonly relianceQuotation: RelianceQuotationService,
    private readonly sbiQuotation: SbiQuotationService,
    private readonly newIndiaQuotation: NewindiaQuotationService,
    private readonly shriramQuotation: ShriramQuotationService,
  ) {}

  async createQuotation(dto: CreateQuotationDto, uniqNumber: string): Promise<CommonQuoteResponse[]> {
    this.logger.log(`Processing quotation for: ${dto.fullName}, uniqNumber: ${uniqNumber}`);

    const insurerCalls = [
      { name: 'ICICI',    fn: () => this.iciciQuotation.getQuote(dto) },
      { name: 'Reliance', fn: () => this.relianceQuotation.getQuote(dto) },
      { name: 'SBI',      fn: () => this.sbiQuotation.getQuote(dto) },
      { name: 'NewIndia', fn: () => this.newIndiaQuotation.getQuote(dto) },
      { name: 'Shriram',  fn: () => this.shriramQuotation.getQuote(dto) },
    ];

    const results = await Promise.allSettled(insurerCalls.map(i => i.fn()));

    return results.map((result, index) => {
      const insurerName = insurerCalls[index].name;
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        
        this.logger.warn(`${insurerName} failed: ${result.reason?.message}`);
        return {
          company: insurerName,
          status: false,
          premium: 0,
          quoteId: null,
          message: result.reason?.message || 'API Error',
        };
      }
    });
  }

  async getQuotesByUniqNumber(uniqNumber: string): Promise<any> {
    return { uniqNumber, message: 'Use POST createnew to fetch fresh quotes' };
  }
}
