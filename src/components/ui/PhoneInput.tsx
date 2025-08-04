'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon, SearchIcon } from 'lucide-react';
import { countryCodes, CountryCode } from '@/data/countryCodes';
import { UseFormRegister, Path } from 'react-hook-form';

interface PhoneInputProps<TFormValues extends Record<string, unknown>> {
  register: UseFormRegister<TFormValues>;
  name: Path<TFormValues>;
  placeholder?: string;
  error?: string;
  defaultCountry?: string;
  onChange?: (value: string, countryCode: CountryCode) => void;
  className?: string;
}

export default function PhoneInput<
  TFormValues extends Record<string, unknown>,
>({
  register,
  name,
  placeholder = 'Phone Number',
  error,
  defaultCountry = 'US',
  onChange,
  className = '',
}: PhoneInputProps<TFormValues>) {
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(
    countryCodes.find((c) => c.code === defaultCountry) || countryCodes[0]
  );
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCountries = countrySearch
    ? countryCodes.filter(
        (country) =>
          country.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
          country.dialCode.includes(countrySearch) ||
          country.code.toLowerCase().includes(countrySearch.toLowerCase())
      )
    : countryCodes;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowCountryDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle country selection
  const handleCountrySelect = (country: CountryCode) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false);
    setCountrySearch('');

    if (onChange) {
      const input = document.querySelector(
        `input[name="${name}"]`
      ) as HTMLInputElement;
      if (input) {
        onChange(input.value, country);
      }
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative flex items-center">
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setShowCountryDropdown(!showCountryDropdown)}
            className="flex items-center space-x-1 px-4 py-3.5 border-2 border-gray-200 rounded-l-2xl text-base text-gray-800 focus:outline-none focus:border-purple-600"
          >
            <span className="text-lg mr-1">{selectedCountry.flag}</span>
            <span>{selectedCountry.dialCode}</span>
            <ChevronDownIcon className="w-4 h-4 ml-1" />
          </button>

          {showCountryDropdown && (
            <div className="absolute z-10 mt-1 w-64 max-h-60 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg">
              <div className="sticky top-0 bg-white p-2 border-b">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search countries..."
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    className="w-full p-2 pl-8 border border-gray-200 rounded-lg text-sm"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <SearchIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div>
                {filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleCountrySelect(country)}
                    className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    <span className="text-lg mr-2">{country.flag}</span>
                    <span className="mr-2">{country.dialCode}</span>
                    <span className="text-sm">{country.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <input
          type="tel"
          placeholder={placeholder}
          {...register(name)}
          className="flex-grow p-4 border-2 border-l-0 border-gray-200 rounded-r-2xl text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-600"
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1 text-left">{error}</p>}
    </div>
  );
}
