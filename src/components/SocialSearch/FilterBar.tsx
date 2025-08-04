export type FilterLabel =
  | 'Location'
  | 'Rating'
  | 'Distance'
  | 'Price'
  | 'People'
  | 'Dietary'
  | 'OpenNow';

const filters: { label: FilterLabel; options: string[] }[] = [
  {
    label: 'Location',
    options: ['Shared', 'London'],
  },
  {
    label: 'Rating',
    options: [
      'All',
      'Must Try 4.8+',
      'Excellent 4.5+',
      'Very Good 3.7+',
      'Good 3.0+',
      'Average 2.5+',
      'Prefer Others 2.0+',
      'Not Good 1.5+',
      'Bad 1.0+',
      'Inedible 0+',
    ],
  },
  {
    label: 'Distance',
    options: ['All', '<1km', '<2km', '<3km', '<5km', '<10km'],
  },
  { label: 'Price', options: ['All', '£', '££', '£££', '££££'] },
  {
    label: 'People',
    options: ['All', 'People I follow', 'Top Foodies', 'Chefs', 'Celebrities'],
  },
  {
    label: 'Dietary',
    options: [
      'None',
      'Vegan',
      'Vegeterian',
      'Pesceterian',
      'Halal',
      'Gluten Free',
    ],
  },
  { label: 'OpenNow', options: ['All', 'Open', 'Closed'] },
];

interface FilterBarProps {
  toggleFilter: (filter: FilterLabel) => void;
  updateFilterLabel: (filter: string, option: string) => void;
  selectedOptions: Record<FilterLabel, string>;
  activeFilter: FilterLabel | null;
}

export default function FilterBar({
  toggleFilter,
  updateFilterLabel,
  selectedOptions,
  activeFilter,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 my-5 relative text-sm font-normal">
      {filters.map((filter) => (
        <div key={filter.label} className="relative">
          {/* Filter Button */}
          <button
            onClick={() => toggleFilter(filter.label)}
            className="text-[#FBFBFB] bg-purpleKulaa hover:bg-purpleKulaa/80 px-4 py-2 rounded-full flex items-center space-x-2 w-{15}"
          >
            <span>{selectedOptions[filter.label]}</span>
            {/* Down Arrow Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {activeFilter === filter.label && (
            <div className="absolute mt-2 bg-white shadow-md rounded-lg z-10 text-nowrap">
              <ul className="text-gray-700">
                {filter.options.map((option, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                    onClick={() => updateFilterLabel(filter.label, option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
