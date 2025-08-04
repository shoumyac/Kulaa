import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/16/solid';
import {
  getRestaurantData,
  getDishData,
  getDishesByRestaurant,
} from '@/components/MakePost/postService';

interface SearchProps {
  page: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  query: string;
  restaurantIdfilter?: string | null;
  setQuery: (value: string) => void;
  onRestaurantSelected?: (restaurant: { id: string; tags: string[] }) => void;
  onDishSelected?: (dish: { id: string; tags: string[] }) => void;
}

const Search: React.FC<SearchProps> = ({
  page,
  setCurrentPage,
  query,
  setQuery,
  restaurantIdfilter,
  onRestaurantSelected,
  onDishSelected,
}) => {
  const [filteredOptions, setFilteredOptions] = useState<string[]>([]);
  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const [restaurantOptions, setRestaurantOptions] = useState<
    { id: string; name: string }[]
  >([]);
  const [dishOptions, setDishOptions] = useState<
    { id: string; name: string }[]
  >([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<
    string | null
  >(null);

  // Fetch data based on the current page
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        if (page === 1) {
          const restaurantData = await getRestaurantData();
          setRestaurantOptions(restaurantData);
        } else if (page > 1) {
          if (restaurantIdfilter) {
            const dishesByRestaurant =
              await getDishesByRestaurant(restaurantIdfilter);
            setDishOptions(
              dishesByRestaurant.map((dish) => ({
                id: dish.id,
                name: dish.name,
              }))
            ); // Transform dish data
          } else {
            const allDishData = await getDishData();
            setDishOptions(allDishData);
          }
        }
      } catch (error) {
        console.error('Error fetching options:', error);
      }
    };

    fetchOptions();
  }, [page, selectedRestaurantId, restaurantIdfilter]);

  // Handle search input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === '') {
      setFilteredOptions([]);
      setDropdownVisible(false);
    } else {
      const options =
        page === 1
          ? restaurantOptions.map((restaurant) => restaurant.name)
          : dishOptions.map((dish) => dish.name);
      const filtered = options.filter((option) =>
        option.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOptions(filtered);
      setDropdownVisible(filtered.length > 0);
    }
  };

  // Handle option selection
  const handleOptionClick = (option: string) => {
    setQuery(option);
    setFilteredOptions([]);
    setDropdownVisible(false);

    if (page === 1 && onRestaurantSelected) {
      const selectedRestaurant = restaurantOptions.find(
        (restaurant) => restaurant.name === option
      );
      if (selectedRestaurant) {
        setSelectedRestaurantId(selectedRestaurant.id); // Save the selected restaurant ID
        onRestaurantSelected({ id: selectedRestaurant.id, tags: [] }); // Assuming no tags are provided initially
      } else {
        alert('Restaurant not found. Please try again.');
      }
    } else if (page > 1 && onDishSelected) {
      const selectedDish = dishOptions.find((dish) => dish.name === option);
      if (selectedDish) {
        onDishSelected({ id: selectedDish.id, tags: [] }); // Assuming no tags are provided initially
      } else {
        alert('Dish not found. Please try again.');
      }
    }
  };

  const navigateToAddNewRestaurantPage = () => {
    if (page === 1) setCurrentPage(7);
  };

  const navigateToAddNewDishPage = () => {
    if (page > 1) setCurrentPage(8);
  };

  return (
    <div className="relative mb-3">
      <h2 className="text-lg font-semibold mb-2">
        {page === 1 ? 'Find a Restaurant' : 'What did you eat?'}
      </h2>

      <p className="text-sm font-normal mb-2">
        {page === 1
          ? 'Search for the right restaurant and location to review (required) :'
          : 'Search for the dish you ate (required) :'}
      </p>

      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3">
          <MagnifyingGlassIcon className="size-4 text-contentTertiary" />
        </div>
        <input
          type="text"
          className="p-2.5 pl-10 w-full text-sm text-black placeholder:text-sm placeholder:text-contentTertiary rounded-full border border-[#A4A4A4] focus-visible:outline-0 h-12"
          placeholder={`Search for ${page === 1 ? 'a Restaurant' : 'a Dish'}`}
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.trim() && setDropdownVisible(true)}
          required
        />
      </div>

      {isDropdownVisible && filteredOptions.length > 0 && (
        <ul className="absolute mt-1 w-full bg-white border border-gray-200 rounded-2xl shadow-lg max-h-40 overflow-y-auto z-10">
          {filteredOptions.map((option, index) => (
            <li
              key={index}
              className="p-2 text-gray-500 hover:text-black hover:bg-purple-100 cursor-pointer"
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}

      <p className="text-sm font-light text-center mt-1">
        Can&apos;t find it?{' '}
        <span
          className="font-bold cursor-pointer"
          onClick={
            page === 1
              ? navigateToAddNewRestaurantPage
              : navigateToAddNewDishPage
          }
        >
          {page === 1 ? 'Add A New Restaurant' : 'Add A New Dish'}
        </span>
      </p>
    </div>
  );
};

export default Search;
