import { useState } from 'react';
import searchIcon from '@/assets/searchIcon.svg';
import FilterBar from './FilterBar';
import { FilterLabel } from './FilterBar';
import RestaurantCard from './RestaurantCard';

const dummyRestaurantData = [
  {
    restaurantName: 'Sate Babi Bawah Pohon',
    cuisineType: 'Balinese',
    priceRange: '$$',
    location: 'Kuta, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.8,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Sate Lilit',
        rating: 4.9,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Pork Ribs',
        rating: 4.7,
        isLiked: true,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Sate Lilit',
        rating: 4.9,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Pork Ribs',
        rating: 4.7,
        isLiked: true,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Sate Lilit',
        rating: 4.9,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Pork Ribs',
        rating: 4.7,
        isLiked: true,
      },
    ],
  },
  {
    restaurantName: 'Warung Laota',
    cuisineType: 'Chinese',
    priceRange: '$$$',
    location: 'Seminyak, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.7,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Bubur Pelangi',
        rating: 4.8,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Cakwe',
        rating: 4.6,
        hasUserAvatar: true,
        userAvatarUrl: 'https://via.placeholder.com/30.png?text=U2',
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Sate Lilit',
        rating: 4.9,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Pork Ribs',
        rating: 4.7,
        isLiked: true,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Sate Lilit',
        rating: 4.9,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Pork Ribs',
        rating: 4.7,
        isLiked: true,
      },
    ],
  },
  {
    restaurantName: "Naughty Nuri's Warung",
    cuisineType: 'BBQ',
    priceRange: '$$$',
    location: 'Ubud, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.9,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'BBQ Ribs',
        rating: 5.0,
        isLiked: true,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Martini',
        rating: 4.8,
      },
    ],
  },
  {
    restaurantName: 'Bebek Bengil (Dirty Duck Diner)',
    cuisineType: 'Indonesian',
    priceRange: '$$$',
    location: 'Ubud, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.6,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Crispy Duck',
        rating: 4.7,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Nasi Campur',
        rating: 4.5,
      },
    ],
  },
  {
    restaurantName: 'Gusto Gelato & Caffé',
    cuisineType: 'Dessert',
    priceRange: '$',
    location: 'Kerobokan, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.9,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Avocado Gelato',
        rating: 4.9,
        hasUserAvatar: true,
        userAvatarUrl: 'https://via.placeholder.com/30.png?text=U3',
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Snickers Gelato',
        rating: 4.8,
        isLiked: true,
      },
    ],
  },
  {
    restaurantName: 'Sisterfields Cafe',
    cuisineType: 'Australian',
    priceRange: '$$$',
    location: 'Seminyak, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.7,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Acai Bowl',
        rating: 4.8,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Big Brekkie',
        rating: 4.6,
      },
    ],
  },
  {
    restaurantName: 'Kynd Community',
    cuisineType: 'Vegan',
    priceRange: '$$',
    location: 'Seminyak, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.8,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Smoothie Bowl',
        rating: 4.9,
        isLiked: true,
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Plant Burger',
        rating: 4.7,
      },
    ],
  },
  {
    restaurantName: 'Milk & Madu',
    cuisineType: 'Cafe',
    priceRange: '$$',
    location: 'Canggu, Bali',
    mainImageUrl:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
    mainRating: 4.7,
    topDishes: [
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Lava Cakes',
        rating: 4.8,
        hasUserAvatar: true,
        userAvatarUrl: 'https://via.placeholder.com/30.png?text=U4',
      },
      {
        imageUrl:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        name: 'Flat White',
        rating: 4.6,
      },
    ],
  },
];

export default function DishesTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterLabel | null>(null);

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
    <div className="flex flex-col h-screen">
      <div className="px-[18%]  mt-6 flex h-16 w-full  justify-center">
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

      <div className="px-[10%]">
        <div className="mt-3">
          <p className="text-xl font-bold">Search Result</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-4 pb-32">
          {dummyRestaurantData.map((restaurant, index) => (
            <RestaurantCard key={index} {...restaurant} />
          ))}
        </div>
      </div>
    </div>
  );
}
