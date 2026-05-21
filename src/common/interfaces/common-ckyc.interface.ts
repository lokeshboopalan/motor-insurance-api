export interface CommonCkycResponse {
  status: boolean;
  kycStatus: string;
  message: string;
  ckycNumber?: string;
  verificationType?: string;
}

export interface CommonCkycRequest {
  customerType: string;
  dob: string;
  panNo?: string;
  fullName: string;
  gender: string;
  mobileNo: string;
  idType: string;
  idNum: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  CompanyName?: string;
  quotationNumber: string;
  email: string;
  lastFourDigitsOfAadhaar?: string;
  aadharNo?: string;
  title?: string;
}
