'use client';

import React from 'react';
import Link from 'next/link';
import DishCard from '@/components/cards/DishCard';

interface TrendingRestaurantProps {
  isReversed: boolean;
  title: string;
  trendingRestaurant: any;
  topDishes: any[];
}

const TrendingRestaurant: React.FC<TrendingRestaurantProps> = ({
  isReversed,
  title,
  trendingRestaurant,
  topDishes,
}) => {
  if (!trendingRestaurant) return null;

  const content = (
    <>
      <div className="flex-1">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="h-64 bg-gray-200">
            <img
              src={trendingRestaurant.image}
              alt={trendingRestaurant.name || 'Restaurant'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-contentPrimary mb-2">
              {trendingRestaurant.name || 'Restaurant Name'}
            </h3>
            <p className="text-contentSecondary mb-2">
              {trendingRestaurant.description || 'Restaurant description'}
            </p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="ml-1 text-sm text-contentSecondary">
                  {trendingRestaurant.rating || 'N/A'}
                </span>
              </div>
              <span className="text-sm text-contentSecondary">
                {trendingRestaurant.location || 'Location'}
              </span>
            </div>
            <Link href={`/restaurant/${trendingRestaurant.id || '1'}`}>
              <button className="w-full bg-purpleKulaa text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                View Menu
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <h4 className="text-lg font-semibold text-contentPrimary mb-4">
          {title || 'Top Dishes'}
        </h4>
        <div className="space-y-4">
          {topDishes && topDishes.map((dish, index) => (
            <div key={dish?.id || `dish-${index}`}>
              <DishCard card={dish} />
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex gap-8 items-start">
      {isReversed ? (
        <>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-contentPrimary mb-4">
              {title || 'Top Dishes'}
            </h4>
            <div className="space-y-4">
              {topDishes && topDishes.map((dish, index) => (
                <div key={dish?.id || `dish-${index}`}>
                  <DishCard card={dish} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gray-200">
                <img
                  src={trendingRestaurant.image}
                  alt={trendingRestaurant.name || 'Restaurant'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-contentPrimary mb-2">
                  {trendingRestaurant.name || 'Restaurant Name'}
                </h3>
                <p className="text-contentSecondary mb-2">
                  {trendingRestaurant.description || 'Restaurant description'}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-sm text-contentSecondary">
                      {trendingRestaurant.rating || 'N/A'}
                    </span>
                  </div>
                  <span className="text-sm text-contentSecondary">
                    {trendingRestaurant.location || 'Location'}
                  </span>
                </div>
                <Link href={`/restaurant/${trendingRestaurant.id || '1'}`}>
                  <button className="w-full bg-purpleKulaa text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                    View Menu
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </>
      ) : (
        content
      )}
    </div>
  );
};

export default TrendingRestaurant;
