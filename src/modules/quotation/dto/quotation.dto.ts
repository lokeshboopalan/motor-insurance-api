import { IsString, IsBoolean, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateQuotationDto {
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() mobileNumber: string;
  @IsString() @IsNotEmpty() productType: string;
  @IsString() @IsNotEmpty() manufactureDate: string;
  @IsString() @IsNotEmpty() registrationDate: string;
  @IsString() @IsNotEmpty() vizRtoCode: string;
  @IsString() @IsNotEmpty() vizVariantId: string;
  @IsBoolean() PAOwnerCoverApplicable: boolean;
  @IsString() @IsOptional() role?: string;
  @IsString() @IsNotEmpty() businessType: string;
  @IsString() @IsNotEmpty() customerType: string;
  @IsString() @IsOptional() email?: string;
}
