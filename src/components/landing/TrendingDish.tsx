'use client';

import React from 'react';
import DishCard from '@/components/cards/DishCard';

interface TrendingDishProps {
  title: string;
  trendingDish: any;
  topDishes: any[];
}

const TrendingDish: React.FC<TrendingDishProps> = ({
  title,
  trendingDish,
  topDishes,
}) => {
  if (!trendingDish) return null;

  return (
    <div className="flex gap-8 items-start">
      <div className="flex-1">
        <h4 className="text-lg font-semibold text-contentPrimary mb-4">
          {title}
        </h4>
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="h-64 bg-gray-200">
            <img
              src={trendingDish.image}
              alt={trendingDish.name || 'Trending dish'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-contentPrimary mb-2">
              {trendingDish.name || 'Trending Dish'}
            </h3>
            <p className="text-contentSecondary mb-2">
              {trendingDish.description || 'Delicious dish description'}
            </p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="ml-1 text-sm text-contentSecondary">
                  {trendingDish.rating || 'N/A'}
                </span>
              </div>
              <span className="text-lg font-semibold text-purpleKulaa">
                £{trendingDish.price || 'N/A'}
              </span>
            </div>
            <p className="text-sm text-contentSecondary">
              {trendingDish.restaurant || 'Restaurant name'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <h4 className="text-lg font-semibold text-contentPrimary mb-4">
          More Popular Dishes
        </h4>
        <div className="space-y-4">
          {topDishes && topDishes.map((dish, index) => (
            <div key={dish?.id || `dish-${index}`}>
              <DishCard card={dish} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingDish;
