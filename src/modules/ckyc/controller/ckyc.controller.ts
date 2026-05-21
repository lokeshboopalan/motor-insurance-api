import { Controller, Post, Query, Body } from '@nestjs/common';
import { CkycService } from '../service/ckyc.service';
import { CkycDto, OvdDto } from '../dto/ckyc.dto';

@Controller('commonapi')
export class CkycController {
  constructor(private readonly ckycService: CkycService) {}

  @Post('kyc')
  async kyc(
    @Query('ckyc') isCkyc: string,
    @Query('ovd') isOvd: string,
    @Query('role') role: string,
    @Body() body: any,
  ) {
    if (isOvd === 'true') {
      return this.ckycService.processOvd(role, body);
    }
    return this.ckycService.processCkyc(role, body as CkycDto);
  }
}
