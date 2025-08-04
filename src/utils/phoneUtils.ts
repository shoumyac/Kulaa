import { CountryCode } from '@/data/countryCodes';

// Helper function to format phone number with country code
export const formatPhoneWithCountryCode = (
  phoneNumber: string,
  countryCode: CountryCode
): string => {
  // Remove any existing plus sign and leading zeros
  const cleanedNumber = phoneNumber.replace(/^\+|^0+/g, '');
  return `${countryCode.dialCode}${cleanedNumber}`;
};
