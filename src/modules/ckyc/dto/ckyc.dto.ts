import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CkycDto {
  @IsString() @IsNotEmpty() customerType: string;
  @IsString() @IsNotEmpty() dob: string;
  @IsString() @IsOptional() panNo?: string;
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() gender: string;
  @IsString() @IsNotEmpty() mobileNo: string;
  @IsString() @IsNotEmpty() idType: string;
  @IsString() @IsNotEmpty() idNum: string;
  @IsString() @IsNotEmpty() firstName: string;
  @IsString() @IsNotEmpty() lastName: string;
  @IsString() @IsOptional() middleName?: string;
  @IsString() @IsOptional() CompanyName?: string;
  @IsString() @IsNotEmpty() quotationNumber: string;
  @IsString() @IsNotEmpty() email: string;
  @IsString() @IsOptional() lastFourDigitsOfAadhaar?: string;
  @IsString() @IsOptional() aadharNo?: string;
  @IsString() @IsOptional() title?: string;
}

export class OvdDto {
  @IsString() @IsNotEmpty() quotationNumber: string;
  @IsString() @IsNotEmpty() customerType: string;
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() gender: string;
  @IsString() @IsNotEmpty() email: string;
  @IsString() @IsNotEmpty() mobileNo: string;
  @IsString() @IsNotEmpty() uniqNumber: string;
  @IsString() @IsNotEmpty() DateOfBirth: string;
  @IsString() @IsOptional() title?: string;
  ovd: {
    documentType: string;
    documentName: string;
    AADHAAR?: string;
  };
}
