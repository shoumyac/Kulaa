'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiMapPin, FiSearch, FiStar, FiHeart, FiMessageCircle, FiBookmark, FiShare, FiUsers, FiHome, FiAward } from 'react-icons/fi';
import locationAPI, { LocationData, Restaurant, Dish, CommunityReview, NearbyArea } from '@/config/locationAPI';

interface LocationPageProps {
  params: {
    country: string;
    city: string;
    suburb: string;
  };
}

export default function LocationPage({ params }: LocationPageProps) {
  const [activeTab, setActiveTab] = useState('restaurants');
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const country = decodeURIComponent(params.country);
  const city = decodeURIComponent(params.city);
  const suburb = decodeURIComponent(params.suburb);
  const fullLocation = `${suburb}, ${city}, ${country}`;
  
  // Fetch location data on component mount
  useEffect(() => {
    const fetchLocationData = async () => {
      try {
        setLoading(true);
        // Updated API call to include full location hierarchy
        const data = await locationAPI.getLocationData(country, city, suburb);
        setLocationData(data);
      } catch (err) {
        setError('Failed to load location data');
        console.error('Error fetching location data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLocationData();
  }, [country, city, suburb]);
  
  const tabs = [
    { id: 'restaurants', label: 'Top Restaurants' },
    { id: 'dishes', label: 'Top Dishes' },
    { id: 'favorites', label: 'Local Favorites' },
    { id: 'highest-rated', label: 'Highest Rated Restaurant' },
    { id: 'locations', label: 'Locations' }
  ];

  const statistics = [
    { icon: FiUsers, value: locationData?.statistics?.residents?.toLocaleString() || '26,000', label: 'residents' },
    { icon: FiHome, value: locationData?.statistics?.restaurants?.toString() || '180', label: 'restaurants' },
    { icon: FiStar, value: locationData?.statistics?.avgRating?.toFixed(1) || '4.2', label: 'avg rating' }
  ];

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading {suburb}...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error || !locationData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error || 'Failed to load location data'}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="text-gray-500 hover:text-gray-700">
                Home
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <Link href={`/location/${country}`} className="text-gray-500 hover:text-gray-700">
                {country}
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <Link href={`/location/${country}/${city}`} className="text-gray-500 hover:text-gray-700">
                {city}
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li className="text-gray-900 font-medium">
              {suburb}
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Best Restaurant & Dishes in {suburb}, {city} (2025 Guide)
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Explore {suburb}'s vibrant food scene - from local favorites to must-try dishes, curated by Kulaa's community of food lovers.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-4xl mx-auto mb-8">
              <div className="bg-white rounded-full p-2 flex items-center shadow-lg">
                <div className="flex-1 flex items-center px-4 py-2 border-r border-gray-200">
                  <FiMapPin className="text-gray-400 mr-2" />
                  <span className="text-gray-900">{fullLocation}</span>
                  <FiSearch className="text-gray-400 ml-auto" />
                </div>
                <div className="flex-1 flex items-center px-4 py-2">
                  <FiSearch className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Search top dishes near you..."
                    className="flex-1 outline-none text-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="flex justify-center space-x-8">
              {statistics.map((stat, index) => (
                <div key={index} className="bg-gray-800 bg-opacity-50 rounded-lg px-6 py-3">
                  <div className="flex items-center space-x-2">
                    <stat.icon className="text-purple-400" />
                    <span className="font-semibold">{stat.value}</span>
                    <span className="text-gray-300">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Richmond Food Scene Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{suburb} Food Scene</h2>
          <div className="text-gray-700 space-y-4">
            <p>{locationData.description}</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'restaurants' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Top Restaurants */}
            <div>
              <div className="bg-purple-100 rounded-full px-4 py-2 inline-flex items-center mb-6">
                <FiAward className="text-purple-600 mr-2" />
                <span className="font-semibold text-gray-900">Top Restaurants</span>
              </div>
              
              <div className="space-y-6">
                {locationData.topRestaurants.map((restaurant) => (
                  <div key={restaurant.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                    <div className="flex">
                      <div className="w-32 h-32 bg-gray-200 flex-shrink-0">
                        <img
                          src={restaurant.image}
                          alt={restaurant.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <FiStar className="text-yellow-400" />
                              <span className="text-sm font-medium">{restaurant.rating}</span>
                              <span className="text-gray-500">•</span>
                              <span className="text-sm text-gray-600">{restaurant.cuisine} • {restaurant.priceRange}</span>
                            </div>
                            <div className="flex items-center mt-2">
                              <FiMapPin className="text-gray-400 mr-1" />
                              <span className="text-sm text-gray-600">{restaurant.location}</span>
                            </div>
                          </div>
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <Link href={`/location/${country}/${city}/${suburb}/restaurants`} className="text-purple-600 hover:text-purple-700 font-medium">
                  View all top restaurants
                </Link>
              </div>
            </div>

            {/* Top Dishes */}
            <div>
              <div className="bg-purple-100 rounded-full px-4 py-2 inline-flex items-center mb-6">
                <FiAward className="text-purple-600 mr-2" />
                <span className="font-semibold text-gray-900">Top Dishes</span>
              </div>
              
              <div className="space-y-6">
                {locationData.topDishes.map((dish) => (
                  <div key={dish.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                    <div className="flex">
                      <div className="w-32 h-32 bg-gray-200 flex-shrink-0">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{dish.name}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <FiStar className="text-yellow-400" />
                              <span className="text-sm font-medium">{dish.rating}</span>
                              <span className="text-gray-500">•</span>
                              <span className="text-sm text-gray-600">{dish.cuisine} • {dish.priceRange} • {dish.restaurant}</span>
                            </div>
                            {dish.badge && (
                              <div className="mt-2">
                                <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                                  {dish.badge}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold text-gray-900">{dish.price}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <Link href={`/location/${country}/${city}/${suburb}/dishes`} className="text-purple-600 hover:text-purple-700 font-medium">
                  View all trending dishes
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Discover local favorites from our community reviews</h2>
            <div className="grid gap-6">
              {locationData.communityReviews.map((review) => (
                <div key={review.id} className="bg-white rounded-lg shadow-sm border p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={review.user.avatar}
                      alt={review.user.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">{review.user.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{review.timeAgo || review.date}</span>
                            <span>Post {review.user.postCount}</span>
                            <span>Avg rating {review.user.avgRating}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                            Follow
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            ⋮
                          </button>
                        </div>
                      </div>
                      
                      {review.restaurant && (
                        <div className="mb-4">
                          <div className="relative">
                            <img
                              src={review.restaurant.image}
                              alt={review.restaurant.name}
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <div className="absolute top-2 right-2 bg-gray-800 bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                              <FiStar className="inline text-yellow-400 mr-1" />
                              {review.restaurant.rating}
                            </div>
                          </div>
                          <div className="mt-2">
                            <h4 className="font-semibold text-gray-900">
                              {review.restaurant.name} <FiStar className="inline text-yellow-400" /> {review.restaurant.rating}
                            </h4>
                            <div className="flex items-center text-sm text-gray-600">
                              <FiMapPin className="mr-1" />
                              {review.restaurant.location}
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <p className="text-gray-700 mb-4">
                        {review.review}
                        <button className="text-purple-600 hover:text-purple-700 ml-1">Expand</button>
                      </p>
                      
                      {review.engagement && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6">
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500">
                              <FiHeart />
                              <span>{review.engagement.likes}</span>
                            </button>
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500">
                              <FiMessageCircle />
                              <span>{review.engagement.comments}</span>
                            </button>
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-yellow-500">
                              <FiBookmark />
                              <span>{review.engagement.saves}</span>
                            </button>
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-green-500">
                              <FiShare />
                              <span>{review.engagement.shares}</span>
                            </button>
                          </div>
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                            Book
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nearby Areas Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Nearby Areas</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {locationData.nearbyAreas.map((area, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="h-32 bg-gray-200">
                <img
                  src={area.image}
                  alt={area.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{area.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{area.distance} away</p>
                <Link href={`/location/${country}/${city}/${area.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center">
                    <span>View restaurant</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurant Map Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant Map</h2>
            <p className="text-gray-600 mb-6">Explore {suburb}'s restaurants with our interactive map</p>
          </div>
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <FiMapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive map will be integrated here</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {locationData.faqs.map((faq, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border cursor-pointer hover:bg-gray-50">
                  <span className="text-gray-900">{faq}</span>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 