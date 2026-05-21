import { Controller, Get } from '@nestjs/common';
import { MastersService } from '../service/masters.service';

@Controller('masters')
export class MastersController {
  constructor(private readonly mastersService: MastersService) {}

  @Get('salutation')
  getSalutations() {
    return this.mastersService.getSalutations();
  }

  @Get('id-types')
  getIdTypes() {
    return this.mastersService.getIdTypes();
  }

  @Get('gender')
  getGenders() {
    return this.mastersService.getGenders();
  }

  @Get('customer-types')
  getCustomerTypes() {
    return this.mastersService.getCustomerTypes();
  }

  @Get('business-types')
  getBusinessTypes() {
    return this.mastersService.getBusinessTypes();
  }

  @Get('product-types')
  getProductTypes() {
    return this.mastersService.getProductTypes();
  }
}
