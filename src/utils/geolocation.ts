import axios from 'axios';

export interface GeolocationData {
  country: string;
  countryCode: string;
  city?: string;
  region?: string;
  timezone?: string;
  ip?: string;
}

/**
 * Fetches the user's country based on their IP address
 * @returns Promise with geolocation data including country
 */
export const getUserCountry = async (): Promise<GeolocationData> => {
  try {
    // Using ipapi.co as it's free and doesn't require API key for basic usage
    const response = await axios.get('https://ipapi.co/json/');

    return {
      country: response.data.country_name,
      countryCode: response.data.country_code,
      city: response.data.city,
      region: response.data.region,
      timezone: response.data.timezone,
      ip: response.data.ip,
    };
  } catch (error) {
    console.error('Error detecting country:', error);
    // Return default values if detection fails
    return {
      country: 'Unknown',
      countryCode: 'XX',
    };
  }
};

/**
 * Alternative method using browser's navigator.language
 * Less accurate but works without API calls
 * @returns Country code based on browser language
 */
export const getCountryFromBrowserLocale = (): string => {
  // Use navigator.language as the primary source with proper type handling
  const language =
    navigator.language ||
    (navigator as unknown as { userLanguage: string }).userLanguage ||
    '';

  // Language tags often have country codes as the second part (e.g., en-US, fr-FR)
  const parts = language.split('-');
  if (parts.length > 1) {
    return parts[1].toUpperCase();
  }

  // Fallback mapping of common languages to likely countries
  const languageToCountryMap: Record<string, string> = {
    en: 'US',
    fr: 'FR',
    es: 'ES',
    de: 'DE',
    it: 'IT',
    pt: 'PT',
    ru: 'RU',
    zh: 'CN',
    ja: 'JP',
    ko: 'KR',
  };

  return languageToCountryMap[parts[0]] || 'Unknown';
};

/**
 * Gets geolocation using the browser's Geolocation API
 * Note: This requires user permission
 * @returns Promise with coordinates
 */
export const getBrowserGeolocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};
