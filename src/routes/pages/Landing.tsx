// @ts-ignore
import { useLoaderData } from 'react-router-dom';
import LandingHeader from '@/components/landing/LandingHeader.tsx';
import TagSelectedLayout from '@/components/landing/TagSelectedLayout.tsx';
import NoTagLayout from '@/components/landing/NoTagLayout.tsx';

const Landing = () => {
  const {
    tag,
    tags,
    offers,
    dishes,
    restaurants,
    burgers,
    dumplings,
    chineseRestaurants,
    coffees,
    tacos,
    indianRestaurants,
    janpaneseRestaurants,
    trendingRestaurant1,
    trendingRestaurant2,
    topDishesForTrendingRestaurant1,
    topDishesForTrendingRestaurant2,
    trendingDish,
    topDishesForTrendingRestaurant,
    trendingRestaurant,
    italianRestaurants,
  } = useLoaderData() as {
    tag: string | null;
    tags: CuisineCategory[];
    offers: Offer[];
    dishes: Dish[];
    restaurants: Restaurant[];
    burgers: Dish[];
    dumplings: Dish[];
    chineseRestaurants: Restaurant[];
    coffees: Dish[];
    tacos: Dish[];
    indianRestaurants: Restaurant[];
    janpaneseRestaurants: Restaurant[];
    trendingRestaurant1: Restaurant;
    topDishesForTrendingRestaurant1: Dish[];
    trendingRestaurant2: Restaurant;
    topDishesForTrendingRestaurant2: Dish[];
    trendingDish: Dish[];
    topDishesForTrendingRestaurant: Dish[];
    trendingRestaurant: Restaurant;
    italianRestaurants: Restaurant[];
  };

  return (
    <div className={'w-full flex justify-center p-8'}>
      <div className={'max-w-screen-2xl flex w-full flex-col gap-y-16'}>
        <LandingHeader tags={tags} />

        {tag ? (
          <TagSelectedLayout
            tag={tag}
            offers={offers}
            dishes={dishes}
            restaurants={restaurants}
            trendingRestaurant={trendingRestaurant}
            topDishesForTrendingRestaurant={topDishesForTrendingRestaurant}
            trendingDish={trendingDish}
          />
        ) : (
          <NoTagLayout
            offers={offers}
            dishes={dishes}
            restaurants={restaurants}
            burgers={burgers}
            dumplings={dumplings}
            chineseRestaurants={chineseRestaurants}
            coffees={coffees}
            tacos={tacos}
            italianRestaurants={italianRestaurants}
            indianRestaurants={indianRestaurants}
            janpaneseRestaurants={janpaneseRestaurants}
            trendingRestaurant1={trendingRestaurant1}
            topDishesForTrendingRestaurant1={topDishesForTrendingRestaurant1}
            trendingRestaurant2={trendingRestaurant2}
            topDishesForTrendingRestaurant2={topDishesForTrendingRestaurant2}
            trendingDish={trendingDish}
          />
        )}
      </div>
    </div>
  );
};

export default Landing;
