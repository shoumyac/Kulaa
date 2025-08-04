'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Star, MapPin, Filter, Search, Users, Utensils, Building } from 'lucide-react';

// Mock search results
const mockSearchResults = {
  restaurants: [
    {
      id: '1',
      name: 'Burger Palace',
      cuisine: 'American',
      rating: 4.5,
      reviewCount: 128,
      location: 'London, Islington',
      image: '/burger.jpeg',
      priceRange: '££',
      tags: ['Burgers', 'Fast Food', 'Casual']
    },
    {
      id: '2',
      name: 'Sushi Master',
      cuisine: 'Japanese',
      rating: 4.8,
      reviewCount: 89,
      location: 'London, Camden',
      image: '/chips.jpeg',
      priceRange: '£££',
      tags: ['Sushi', 'Asian', 'Fine Dining']
    },
    {
      id: '3',
      name: 'Pizza Express',
      cuisine: 'Italian',
      rating: 4.3,
      reviewCount: 156,
      location: 'London, Soho',
      image: '/salad.jpeg',
      priceRange: '££',
      tags: ['Pizza', 'Italian', 'Casual']
    }
  ],
  dishes: [
    {
      id: '1',
      name: 'Classic Cheeseburger',
      restaurant: 'Burger Palace',
      price: '£12.99',
      rating: 4.6,
      image: '/burger.jpeg',
      tags: ['Beef', 'Cheese', 'Bun']
    },
    {
      id: '2',
      name: 'California Roll',
      restaurant: 'Sushi Master',
      price: '£16.99',
      rating: 4.7,
      image: '/chips.jpeg',
      tags: ['Sushi', 'Avocado', 'Crab']
    }
  ],
  users: [
    {
      id: '1',
      name: 'Jane Smith',
      username: 'foodie_jane',
      avatar: '/avatars/Jaz.jpg',
      followers: 1234,
      bio: 'Food enthusiast and restaurant reviewer'
    },
    {
      id: '2',
      name: 'Mike Johnson',
      username: 'chef_mike',
      avatar: '/avatars/Alex.jpg',
      followers: 567,
      bio: 'Professional chef sharing culinary experiences'
    }
  ]
};

function RestaurantCard({ restaurant }: { restaurant: any }) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className="h-48 bg-gray-200">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-contentPrimary mb-1">
            {restaurant.name}
          </h3>
          <p className="text-contentSecondary text-sm mb-2">
            {restaurant.cuisine} • {restaurant.location}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm text-contentSecondary ml-1">
                {restaurant.rating} ({restaurant.reviewCount})
              </span>
            </div>
            <span className="text-sm text-contentSecondary">{restaurant.priceRange}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {restaurant.tags.slice(0, 2).map((tag: string) => (
              <span
                key={tag}
                className="px-2 py-1 bg-purpleKulaa/10 text-purpleKulaa text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

function DishCard({ dish }: { dish: any }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-48 bg-gray-200">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-contentPrimary mb-1">
          {dish.name}
        </h3>
        <p className="text-contentSecondary text-sm mb-2">{dish.restaurant}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm text-contentSecondary ml-1">{dish.rating}</span>
          </div>
          <span className="text-lg font-semibold text-purpleKulaa">{dish.price}</span>
        </div>
      </div>
    </div>
  );
}

function UserCard({ user }: { user: any }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition-shadow">
      <div className="flex items-center space-x-3">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-contentPrimary">{user.name}</h3>
          <p className="text-sm text-contentSecondary">@{user.username}</p>
          <p className="text-sm text-contentSecondary mt-1">{user.bio}</p>
          <p className="text-xs text-contentSecondary mt-1">
            {user.followers} followers
          </p>
        </div>
        <Button variant="default" className="text-xs">
          Follow
        </Button>
      </div>
    </div>
  );
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('restaurants');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('keyword') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [showFilters, setShowFilters] = useState(false);

  const tabs = [
    { id: 'restaurants', label: 'Restaurants', icon: Building, count: mockSearchResults.restaurants.length },
    { id: 'dishes', label: 'Dishes', icon: Utensils, count: mockSearchResults.dishes.length },
    { id: 'users', label: 'Users', icon: Users, count: mockSearchResults.users.length }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would trigger a search
    console.log('Searching for:', searchQuery, 'in:', location);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Search Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for restaurants, dishes, or users..."
                  className="w-full"
                />
              </div>
              <div className="w-48">
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="w-full"
                />
              </div>
              <Button type="submit" variant="default" className="flex items-center space-x-2">
                <Search className="w-4 h-4" />
                <span>Search</span>
              </Button>
              <Button
                type="button"
                variant="plain"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </Button>
            </div>

            {showFilters && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-contentPrimary mb-1">
                    Cuisine
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>All Cuisines</option>
                    <option>Italian</option>
                    <option>Japanese</option>
                    <option>American</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-contentPrimary mb-1">
                    Price Range
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>Any Price</option>
                    <option>£</option>
                    <option>££</option>
                    <option>£££</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-contentPrimary mb-1">
                    Rating
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>Any Rating</option>
                    <option>4+ Stars</option>
                    <option>3+ Stars</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-contentPrimary mb-1">
                    Distance
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>Any Distance</option>
                    <option>Within 1 mile</option>
                    <option>Within 5 miles</option>
                  </select>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Search Results */}
        <div className="bg-white rounded-lg shadow-lg">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-purpleKulaa text-purpleKulaa'
                      : 'border-transparent text-contentSecondary hover:text-contentPrimary'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          {/* Results */}
          <div className="p-6">
            {activeTab === 'restaurants' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockSearchResults.restaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            )}

            {activeTab === 'dishes' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockSearchResults.dishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </div>
            )}

            {activeTab === 'users' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockSearchResults.users.map((user) => (
                  <UserCard key={user.id} user={user} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* No Results Message */}
        {searchQuery && (
          <div className="text-center py-8">
            <p className="text-contentSecondary">
              Showing results for "{searchQuery}"
              {location && ` in ${location}`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
} 