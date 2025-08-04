'use client';

import { useState, useRef, useEffect, MouseEvent } from 'react';
import { useRouter } from 'next/navigation';
import chevronDown from '../assets/chevron-down.svg';
import searchIcon from '../assets/searchIcon.svg';
import { api } from '../config/api.ts';

type Region = {
  regionName: string;
  id: number;
};

const SearchBar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Location');
  const [searchQuery, setSearchQuery] = useState('');
  const [regions, setRegions] = useState<Region[]>([]); // Fixed regions type
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchRegions = async () => {
      try {
        const response = await api.get('/regions/all');
        if (response.data && response.data.data) {
          setRegions(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching regions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRegions();
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleOptionClick = (location: string) => {
    setSelectedLocation(location);
    setDropdownOpen(false);
  };

  const handleClickOutside = (event: MouseEvent | Event) => {
    const target = event.target as Node;
    if (dropdownRef.current && !dropdownRef.current.contains(target)) {
      setDropdownOpen(false);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const searchParams = new URLSearchParams();
    if (searchQuery) searchParams.set('keyword', searchQuery);
    if (selectedLocation !== 'Location')
      searchParams.set('location', selectedLocation);

    router.push(`/search?${searchParams.toString()}`);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <form className="max-w-md min-w-full" onSubmit={handleSearch}>
      <div className="flex h-[72px] w-full">
        <label
          htmlFor="location-search"
          className="mb-2 text-sm font-medium text-gray-900 sr-only"
        >
          Search
        </label>
        <div className="relative w-full h-full" ref={dropdownRef}>
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <img src={searchIcon} alt="Search Icon" />
          </div>
          <input
            type="search"
            id="location-search"
            className="block p-2.5 pl-12 w-full z-20 text-sm text-black placeholder:text-contentTertiary rounded-3xl border-2 focus-visible:outline-0 h-full"
            placeholder="Search for Food, Restaurants and Offers"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchQuery(e.target.value)
            }
            required
          />

          <div className="flex flex-row absolute top-0 end-0 h-full">
            <button
              id="dropdown-button-2"
              className="flex-shrink-0 gap-3 flex-row z-5 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-500"
              type="button"
              onClick={toggleDropdown}
            >
              {selectedLocation}
              <img src={chevronDown} alt="Dropdown" />
            </button>
          </div>

          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 z-10 bg-white border border-gray-300 rounded-lg shadow-lg mt-1">
              {isLoading ? (
                <div className="p-4 text-center text-gray-500">Loading...</div>
              ) : (
                <ul className="py-2">
                  {regions.map((region) => (
                    <li key={region.id}>
                      <button
                        type="button"
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => handleOptionClick(region.regionName)}
                      >
                        {region.regionName}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="p-2.5 text-sm font-medium text-white bg-purpleKulaa rounded-r-3xl hover:bg-purpleKulaa/80 focus:ring-4 focus:outline-none focus:ring-purpleKulaa/30"
        >
          <svg
            className="w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
          <span className="sr-only">Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
