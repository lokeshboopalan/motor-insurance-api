import { Injectable } from '@nestjs/common';

@Injectable()
export class MastersService {
  getSalutations() {
    return [
      { value: 'Mr', label: 'Mr' },
      { value: 'Mrs', label: 'Mrs' },
      { value: 'Miss', label: 'Miss' },
      { value: 'Dr', label: 'Dr' },
      { value: 'Company', label: 'Company' },
    ];
  }

  getIdTypes() {
    return [
      { value: 'PAN', label: 'PAN Card' },
      { value: 'AADHAAR', label: 'Aadhaar Card' },
      { value: 'PASSPORT', label: 'Passport' },
      { value: 'VOTER_ID', label: 'Voter ID' },
      { value: 'DRIVING_LICENSE', label: 'Driving License' },
    ];
  }

  getGenders() {
    return [
      { value: 'MALE', label: 'Male' },
      { value: 'FEMALE', label: 'Female' },
      { value: 'OTHER', label: 'Other' },
    ];
  }

  getCustomerTypes() {
    return [
      { value: 'individual', label: 'Individual' },
      { value: 'company', label: 'Company' },
    ];
  }

  getBusinessTypes() {
    return [
      { value: 'New Business', label: 'New Business' },
      { value: 'Renewal', label: 'Renewal' },
      { value: 'Rollover', label: 'Rollover' },
    ];
  }

  getProductTypes() {
    return [
      { value: 'PrivateCar', label: 'Private Car' },
      { value: 'TwoWheeler', label: 'Two Wheeler' },
    ];
  }
}
