'use client';

import AppComingSoon from '@/components/AppComingSoon';
import DishCard from '@/components/cards/DishCard';
import OfferCard from '@/components/cards/OfferCard';
import ExploreOptions from '@/components/seo-dropdown/ExploreOptions';
import TrendingRestaurant from '@/components/landing/TrendingRestaurant';
import CardRowContainer from '@/components/landing/CardRowContainer';
import RestaurantCard from '@/components/cards/RestaurantCard';
import TrendingDish from './TrendingDish';

interface NoTagLayoutProps {
  offers: any[] | null;
  dishes: any[] | null;
  restaurants: any[] | null;
  burgers: any[] | null;
  dumplings: any[] | null;
  chineseRestaurants: any[] | null;
  coffees: any[] | null;
  tacos: any[] | null;
  italianRestaurants: any[] | null;
  indianRestaurants: any[] | null;
  janpaneseRestaurants: any[] | null;
  trendingRestaurant1: any | null;
  trendingRestaurant2: any | null;
  trendingDish: any[] | null;
  topDishesForTrendingRestaurant1: any[] | null;
  topDishesForTrendingRestaurant2: any[] | null;
}

const NoTagLayout: React.FC<NoTagLayoutProps> = ({
  offers = [],
  dishes = [],
  restaurants = [],
  burgers = [],
  dumplings = [],
  chineseRestaurants = [],
  coffees = [],
  tacos = [],
  italianRestaurants = [],
  indianRestaurants = [],
  janpaneseRestaurants = [],
  trendingRestaurant1 = null,
  trendingRestaurant2 = null,
  trendingDish = [],
  topDishesForTrendingRestaurant1 = [],
  topDishesForTrendingRestaurant2 = [],
}) => (
  <>
    {offers && offers.length > 0 && (
      <CardRowContainer title="Special Offers" gap={30}>
        {offers.slice(0, 3).map((card, index) => (
          <div key={card?.id || `offer-${index}`}>
            <OfferCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {dishes && dishes.length > 0 && (
      <CardRowContainer title="Top Dishes in London" gap={60}>
        {dishes.map((card, index) => (
          <div key={card?.id || `dish-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {restaurants && restaurants.length > 0 && (
      <CardRowContainer title="Top Restaurants in London" gap={30}>
        {restaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {trendingRestaurant1 && (
      <TrendingRestaurant
        isReversed={false}
        title="Trending Restaurant"
        trendingRestaurant={trendingRestaurant1}
        topDishes={topDishesForTrendingRestaurant1 || []}
      />
    )}

    {burgers && burgers.length > 0 && (
      <CardRowContainer title="Top 5 Burgers in London" gap={30}>
        {burgers.map((card, index) => (
          <div key={card?.id || `burger-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    <AppComingSoon />

    {dumplings && dumplings.length > 0 && (
      <CardRowContainer title="Top 5 Dumplings in London" gap={30}>
        {dumplings.map((card, index) => (
          <div key={card?.id || `dumpling-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {trendingRestaurant2 && (
      <TrendingRestaurant
        isReversed={true}
        title="Trending Restaurant"
        trendingRestaurant={trendingRestaurant2}
        topDishes={topDishesForTrendingRestaurant2 || []}
      />
    )}

    {chineseRestaurants && chineseRestaurants.length > 0 && (
      <CardRowContainer title="Top 5 Chinese Restaurants in London" gap={30}>
        {chineseRestaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `chinese-restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {coffees && coffees.length > 0 && (
      <CardRowContainer title="Top 5 Coffees in London" gap={30}>
        {coffees.map((card, index) => (
          <div key={card?.id || `coffee-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {tacos && tacos.length > 0 && (
      <CardRowContainer title="Top 5 Tacos in London" gap={30}>
        {tacos.map((card, index) => (
          <div key={card?.id || `taco-${index}`}>
            <DishCard card={card} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {italianRestaurants && italianRestaurants.length > 0 && (
      <CardRowContainer title="Top 5 Italian Restaurants in London" gap={30}>
        {italianRestaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `italian-restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {indianRestaurants && indianRestaurants.length > 0 && (
      <CardRowContainer title="Top 5 Indian Restaurants in London" gap={30}>
        {indianRestaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `indian-restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    {janpaneseRestaurants && janpaneseRestaurants.length > 0 && (
      <CardRowContainer title="Top 5 Japanese Restaurants in London" gap={30}>
        {janpaneseRestaurants.map((restaurant, index) => (
          <div key={restaurant?.id || `japanese-restaurant-${index}`}>
            <RestaurantCard card={restaurant} />
          </div>
        ))}
      </CardRowContainer>
    )}

    <ExploreOptions />
  </>
);

export default NoTagLayout;
