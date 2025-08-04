import { useState } from 'react';
import searchIcon from '@/assets/searchIcon.svg';
import DishCard from './DishCard';
import FilterBar, { FilterLabel } from './FilterBar';

export default function DishesTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterLabel | null>(null);

  // Sample dish data
  const dishes = [
    {
      id: 1,
      name: 'Mie Gacoan',
      description: 'Sweet & spicy noodle',
      price: '$14.99',
      rating: 4.9,
      location: 'Nandos',
      area: 'Jimbaran',
      city: 'Bali',
      imageUrl:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 2,
      name: 'Mie Gacoan',
      description: 'Sweet & spicy noodle',
      price: '$14.99',
      rating: 4.9,
      location: 'Nandos',
      area: 'Jimbaran',
      city: 'Bali',
      imageUrl:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 3,
      name: 'Mie Gacoan',
      description: 'Sweet & spicy noodle',
      price: '$14.99',
      rating: 4.9,
      location: 'Nandos',
      area: 'Jimbaran',
      city: 'Bali',
      imageUrl:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 4,
      name: 'Mie Gacoan',
      description: 'Sweet & spicy noodle',
      price: '$14.99',
      rating: 4.9,
      location: 'Nandos',
      area: 'Jimbaran',
      city: 'Bali',
      imageUrl:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    },
  ];

  // Filters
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

  return (
    <div className="flex px-[18%] flex-col h-screen">
      <div className="mt-6 flex h-16 w-full  justify-center">
        <div className="relative w-full h-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <img src={searchIcon} alt="Search Icon" />
          </div>
          <input
            type="search"
            id="location-search"
            className="block py-5 pl-12 w-full z-20 text-sm text-black placeholder:text-contentTertiary rounded-3xl border-2 focus-visible:outline-0 h-full"
            placeholder="Find for Dishes"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchQuery(e.target.value)
            }
            required
          />

          <div className="flex flex-row absolute top-0 end-0 h-full">
            <button
              type="submit"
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

      <div className="mt-3">
        <p className="text-xl font-bold">Search Result</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-4 pb-32">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            name={dish.name}
            description={dish.description}
            price={dish.price}
            rating={dish.rating}
            location={dish.location}
            area={dish.area}
            city={dish.city}
            imageUrl={dish.imageUrl}
            onLike={() => console.log(`Liked ${dish.name}`)}
          />
        ))}
      </div>
    </div>
  );
}
