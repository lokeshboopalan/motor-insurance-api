export interface CommonQuoteResponse {
  company: string;
  status: boolean;
  premium: number;
  quoteId: string | null;
  message: string;
  netPremium?: number;
  gst?: number;
  totalPremium?: number;
  policyType?: string;
  insuredDeclaredValue?: number;
  addOns?: Record<string, any>;
}

export interface CommonQuoteRequest {
  fullName: string;
  mobileNumber: string;
  productType: string;
  manufactureDate: string;
  registrationDate: string;
  vizRtoCode: string;
  vizVariantId: string;
  PAOwnerCoverApplicable: boolean;
  role?: string;
  businessType: string;
  customerType: string;
  email?: string;
  uniqNumber?: string;
}
