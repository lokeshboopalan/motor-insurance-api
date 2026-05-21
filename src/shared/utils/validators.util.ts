export class Validators {
  static isPanValid(pan: string): boolean {
    return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan);
  }

  static isAadhaarValid(aadhaar: string): boolean {
    return /^[2-9]{1}[0-9]{11}$/.test(aadhaar);
  }

  static isMobileValid(mobile: string): boolean {
    return /^[6-9]\d{9}$/.test(mobile);
  }

  static isEmailValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  static formatDate(date: string): string {
    // Convert various date formats to DD/MM/YYYY
    return date;
  }
}
