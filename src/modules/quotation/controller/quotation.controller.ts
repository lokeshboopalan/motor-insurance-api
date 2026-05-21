import { Controller, Post, Get, Query, Body, Param } from '@nestjs/common';
import { QuotationService } from '../service/quotation.service';
import { CreateQuotationDto } from '../dto/quotation.dto';

@Controller('common/vahan')
export class QuotationController {
  constructor(private readonly quotationService: QuotationService) {}

  @Post('createnew')
  async createQuotation(
    @Query('businessType') businessType: string,
    @Query('uniqNumber') uniqNumber: string,
    @Query('idNumber') idNumber: string,
    @Body() dto: CreateQuotationDto,
  ) {
    dto.businessType = dto.businessType || businessType;
    return this.quotationService.createQuotation(dto, uniqNumber);
  }

  @Get('quotes/:uniqNumber')
  async getQuotes(@Param('uniqNumber') uniqNumber: string) {
    return this.quotationService.getQuotesByUniqNumber(uniqNumber);
  }
}
