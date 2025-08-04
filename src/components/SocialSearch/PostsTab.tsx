import PostListByRating from '@/components/SocialSearch/PostListByRating';
import searchIcon from '@/assets/searchIcon.svg';
import { useState } from 'react';
import FilterBar from './FilterBar';

// Define the valid filter labels
type FilterLabel =
  | 'Location'
  | 'Rating'
  | 'Distance'
  | 'Price'
  | 'People'
  | 'Dietary'
  | 'OpenNow';

function PostsTab() {
  // Search bar
  const [searchQuery, setSearchQuery] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');

  // Filters
  const [activeFilter, setActiveFilter] = useState<FilterLabel | null>(null); // Tracks which filter dropdown is open
  const [selectedOptions, setSelectedOptions] = useState<
    Record<FilterLabel, string>
  >({
    Location: 'Location',
    Rating: 'Rating',
    Distance: 'Distance',
    Price: 'Price',
    People: 'People',
    Dietary: 'Dietary',
    OpenNow: 'Open Now',
  });

  const toggleFilter = (filter: FilterLabel) => {
    setActiveFilter((prev) => (prev === filter ? null : filter)); // Toggle the filter dropdown
  };

  const updateFilterLabel = (filter: string, option: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [filter]: option, // Update the selected label for the filter
    }));
    setActiveFilter(null); // Close the dropdown
  };

  const getRatingRange = (rating: string): [number, number] => {
    const ranges: Record<string, [number, number]> = {
      All: [0, 5],
      'Must Try 4.8+': [4.8, 5.0],
      'Excellent 4.5+': [4.5, 4.7],
      'Very Good 3.7+': [3.7, 4.4],
      'Good 3.0+': [3.0, 3.6],
      'Average 2.5+': [2.5, 2.9],
      'Prefer Others 2.0+': [2.0, 2.4],
      'Not Good 1.5+': [1.5, 1.9],
      'Bad 1.0+': [1.0, 1.4],
      'Inedible 0+': [0.0, 0.9],
    };

    return ranges[rating] || [0, 5]; // Default range
  };

  // Pass the selected range to PostListByRating
  const [minRating, maxRating] = getRatingRange(selectedOptions['Rating']);

  // Handles search by setting searchKeyword to the trimmed searchQuery
  const handleSearch = () => {
    setSearchKeyword(searchQuery.trim());
  };

  return (
    <div className="flex px-[18%] flex-col h-screen">
      {/* Search Bar */}
      <div className="mt-6 flex h-16 w-full  justify-center">
        <div className="relative w-full h-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <img src={searchIcon} alt="Search Icon" />
          </div>
          <input
            type="search"
            id="location-search"
            className="block py-5 pl-12 w-full z-20 text-sm text-black placeholder:text-contentTertiary rounded-3xl border-2 focus-visible:outline-0 h-full"
            placeholder="Find for Posts"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchQuery(e.target.value)
            }
            required
          />

          <div className="flex flex-row absolute top-0 end-0 h-full">
            <button
              type="button"
              onClick={handleSearch}
              className="h-full leading-none items-center flex py-2.5 px-6 text-sm font-normal text-[#FBFBFB] bg-purpleKulaa rounded-3xl hover:bg-purpleKulaa/80"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <FilterBar
        toggleFilter={toggleFilter}
        updateFilterLabel={updateFilterLabel}
        selectedOptions={selectedOptions}
        activeFilter={activeFilter}
      />

      {/* Posts List By Rating */}
      <PostListByRating
        searchKeyword={searchKeyword}
        minRating={minRating}
        maxRating={maxRating}
      />
    </div>
  );
}

export default PostsTab;
