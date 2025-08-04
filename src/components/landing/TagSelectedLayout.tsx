'use client';

import React from 'react';
import DishCard from '@/components/cards/DishCard';
import OfferCard from '@/components/cards/OfferCard';
import CardRowContainer from '@/components/landing/CardRowContainer';
import RestaurantCard from '@/components/cards/RestaurantCard';
import TrendingRestaurant from '@/components/landing/TrendingRestaurant';
import TrendingDish from './TrendingDish';

interface TagSelectedLayoutProps {
  tag: string;
  offers: any[] | null;
  dishes: any[] | null;
  restaurants: any[] | null;
  trendingRestaurant: any | null;
  topDishesForTrendingRestaurant: any[] | null;
  trendingDish: any[] | null;
}

const TagSelectedLayout: React.FC<TagSelectedLayoutProps> = ({
  tag,
  offers = [],
  dishes = [],
  restaurants = [],
  trendingRestaurant = null,
  topDishesForTrendingRestaurant = [],
  trendingDish = [],
}) => (
  <>
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-contentPrimary mb-2">
        {tag} in London
      </h1>
      <p className="text-contentSecondary">
        Discover the best {tag.toLowerCase()} restaurants and dishes
      </p>
    </div>

    {offers && offers.length > 0 && (
      <CardRowContainer title={`${tag} Offers`} gap={30}>
        {offers.map((card, index) => (
          <div key={card?.id || `offer-${index}`}>
            <OfferCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {dishes && dishes.length > 0 && (
      <CardRowContainer title={`Top ${tag} Dishes`} gap={60}>
        {dishes.map((card, index) => (
          <div key={card?.id || `dish-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {restaurants && restaurants.length > 0 && (
      <CardRowContainer title={`Top ${tag} Restaurants`} gap={30}>
        {restaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {trendingRestaurant && (
      <TrendingRestaurant
        isReversed={false}
        title={`Trending ${tag} Restaurant`}
        trendingRestaurant={trendingRestaurant}
        topDishes={topDishesForTrendingRestaurant || []}
      />
    )}

    {trendingDish && trendingDish.length > 0 && (
      <TrendingDish
        title={`Trending ${tag} Dish`}
        trendingDish={trendingDish[0]}
        topDishes={trendingDish.slice(1, 3)}
      />
    )}
  </>
);

export default TagSelectedLayout;
