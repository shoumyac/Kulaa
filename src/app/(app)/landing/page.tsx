'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import LandingHeader from '@/components/landing/LandingHeader';
import TagSelectedLayout from '@/components/landing/TagSelectedLayout';
import NoTagLayout from '@/components/landing/NoTagLayout';

// Mock data types
interface CuisineCategory {
  id: number;
  tagName: string;
  imageURL: string;
}

interface Offer {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  originalPrice: number;
}

interface Dish {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  restaurant: string;
}

interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  cuisine: string;
  location: string;
}

// Mock data
const mockTags: CuisineCategory[] = [
  { id: 1, tagName: 'Italian', imageURL: '🍝' },
  { id: 2, tagName: 'Chinese', imageURL: '🥢' },
  { id: 3, tagName: 'Japanese', imageURL: '🍣' },
  { id: 4, tagName: 'Indian', imageURL: '🍛' },
  { id: 5, tagName: 'Mexican', imageURL: '🌮' },
  { id: 6, tagName: 'Thai', imageURL: '🍜' },
  { id: 7, tagName: 'American', imageURL: '🍔' },
  { id: 8, tagName: 'French', imageURL: '🥐' },
  { id: 9, tagName: 'Mediterranean', imageURL: '🥙' },
  { id: 10, tagName: 'Korean', imageURL: '🍚' },
  { id: 11, tagName: 'Vietnamese', imageURL: '🍜' },
  { id: 12, tagName: 'Greek', imageURL: '🥗' },
];

const mockOffers: Offer[] = [
  {
    id: '1',
    title: '50% Off Pasta',
    description: 'Authentic Italian pasta dishes',
    image: '/burger.jpeg',
    price: 12.99,
    originalPrice: 25.99,
  },
  {
    id: '2',
    title: 'Free Delivery',
    description: 'On orders over £20',
    image: '/chips.jpeg',
    price: 0,
    originalPrice: 5.99,
  },
  {
    id: '3',
    title: 'Buy 1 Get 1 Free',
    description: 'On selected pizzas',
    image: '/salad.jpeg',
    price: 15.99,
    originalPrice: 31.98,
  },
];

const mockDishes: Dish[] = [
  {
    id: '1',
    name: 'Truffle Pasta',
    description: 'Creamy truffle pasta with parmesan',
    image: '/burger.jpeg',
    price: 18.99,
    rating: 4.8,
    restaurant: 'Bella Italia',
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    description: 'Classic tomato and mozzarella',
    image: '/chips.jpeg',
    price: 14.99,
    rating: 4.6,
    restaurant: 'Pizza Palace',
  },
  {
    id: '3',
    name: 'Sushi Roll Set',
    description: 'Fresh salmon and avocado rolls',
    image: '/salad.jpeg',
    price: 22.99,
    rating: 4.9,
    restaurant: 'Sakura Sushi',
  },
];

const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Bella Italia',
    description: 'Authentic Italian cuisine',
    image: '/burger.jpeg',
    rating: 4.7,
    cuisine: 'Italian',
    location: 'Soho, London',
  },
  {
    id: '2',
    name: 'Sakura Sushi',
    description: 'Fresh Japanese sushi',
    image: '/chips.jpeg',
    rating: 4.8,
    cuisine: 'Japanese',
    location: 'Mayfair, London',
  },
  {
    id: '3',
    name: 'Spice Garden',
    description: 'Traditional Indian dishes',
    image: '/salad.jpeg',
    rating: 4.5,
    cuisine: 'Indian',
    location: 'Brick Lane, London',
  },
];

const mockBurgers: Dish[] = [
  {
    id: 'b1',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce and tomato',
    image: '/burger.jpeg',
    price: 12.99,
    rating: 4.5,
    restaurant: 'Burger House',
  },
  {
    id: 'b2',
    name: 'Cheese Burger',
    description: 'Beef patty with melted cheese',
    image: '/chips.jpeg',
    price: 14.99,
    rating: 4.6,
    restaurant: 'Burger Palace',
  },
];

const mockDumplings: Dish[] = [
  {
    id: 'd1',
    name: 'Steamed Dumplings',
    description: 'Pork and vegetable dumplings',
    image: '/burger.jpeg',
    price: 8.99,
    rating: 4.7,
    restaurant: 'Dumpling House',
  },
  {
    id: 'd2',
    name: 'Pan-Fried Dumplings',
    description: 'Crispy bottom dumplings',
    image: '/chips.jpeg',
    price: 9.99,
    rating: 4.8,
    restaurant: 'Dumpling Palace',
  },
];

const mockChineseRestaurants: Restaurant[] = [
  {
    id: 'c1',
    name: 'Golden Dragon',
    description: 'Traditional Chinese cuisine',
    image: '/burger.jpeg',
    rating: 4.6,
    cuisine: 'Chinese',
    location: 'Chinatown, London',
  },
  {
    id: 'c2',
    name: 'Lucky Star',
    description: 'Modern Chinese fusion',
    image: '/chips.jpeg',
    rating: 4.4,
    cuisine: 'Chinese',
    location: 'Soho, London',
  },
];

const mockCoffees: Dish[] = [
  {
    id: 'co1',
    name: 'Flat White',
    description: 'Smooth coffee with steamed milk',
    image: '/burger.jpeg',
    price: 3.99,
    rating: 4.5,
    restaurant: 'Coffee Corner',
  },
  {
    id: 'co2',
    name: 'Cappuccino',
    description: 'Classic Italian coffee',
    image: '/chips.jpeg',
    price: 3.49,
    rating: 4.4,
    restaurant: 'Coffee House',
  },
];

const mockTacos: Dish[] = [
  {
    id: 't1',
    name: 'Beef Tacos',
    description: 'Spicy beef with fresh salsa',
    image: '/burger.jpeg',
    price: 7.99,
    rating: 4.6,
    restaurant: 'Taco Town',
  },
  {
    id: 't2',
    name: 'Chicken Tacos',
    description: 'Grilled chicken with guacamole',
    image: '/chips.jpeg',
    price: 6.99,
    rating: 4.5,
    restaurant: 'Taco Palace',
  },
];

const mockItalianRestaurants: Restaurant[] = [
  {
    id: 'i1',
    name: 'Roma Restaurant',
    description: 'Authentic Roman cuisine',
    image: '/burger.jpeg',
    rating: 4.7,
    cuisine: 'Italian',
    location: 'Covent Garden, London',
  },
  {
    id: 'i2',
    name: 'Tuscany',
    description: 'Tuscan specialties',
    image: '/chips.jpeg',
    rating: 4.5,
    cuisine: 'Italian',
    location: 'Chelsea, London',
  },
];

const mockIndianRestaurants: Restaurant[] = [
  {
    id: 'in1',
    name: 'Taj Mahal',
    description: 'Royal Indian dining',
    image: '/burger.jpeg',
    rating: 4.6,
    cuisine: 'Indian',
    location: 'Brick Lane, London',
  },
  {
    id: 'in2',
    name: 'Spice Route',
    description: 'Modern Indian cuisine',
    image: '/chips.jpeg',
    rating: 4.4,
    cuisine: 'Indian',
    location: 'Camden, London',
  },
];

const mockJapaneseRestaurants: Restaurant[] = [
  {
    id: 'j1',
    name: 'Tokyo Sushi',
    description: 'Authentic Japanese sushi',
    image: '/burger.jpeg',
    rating: 4.8,
    cuisine: 'Japanese',
    location: 'Mayfair, London',
  },
  {
    id: 'j2',
    name: 'Osaka Ramen',
    description: 'Traditional ramen bowls',
    image: '/chips.jpeg',
    rating: 4.6,
    cuisine: 'Japanese',
    location: 'Soho, London',
  },
];

const mockTrendingRestaurant1: Restaurant = {
  id: 'tr1',
  name: 'The Grand Bistro',
  description: 'French-inspired modern cuisine',
  image: '/burger.jpeg',
  rating: 4.9,
  cuisine: 'French',
  location: 'Mayfair, London',
};

const mockTrendingRestaurant2: Restaurant = {
  id: 'tr2',
  name: 'Ocean Blue',
  description: 'Fresh seafood and Mediterranean dishes',
  image: '/chips.jpeg',
  rating: 4.7,
  cuisine: 'Mediterranean',
  location: 'Chelsea, London',
};

const mockTopDishesForTrendingRestaurant1: Dish[] = [
  {
    id: 'td1',
    name: 'Beef Wellington',
    description: 'Classic French beef dish',
    image: '/burger.jpeg',
    price: 45.99,
    rating: 4.9,
    restaurant: 'The Grand Bistro',
  },
  {
    id: 'td2',
    name: 'Coq au Vin',
    description: 'Braised chicken in wine',
    image: '/chips.jpeg',
    price: 28.99,
    rating: 4.8,
    restaurant: 'The Grand Bistro',
  },
];

const mockTopDishesForTrendingRestaurant2: Dish[] = [
  {
    id: 'td3',
    name: 'Grilled Sea Bass',
    description: 'Fresh Mediterranean sea bass',
    image: '/salad.jpeg',
    price: 32.99,
    rating: 4.7,
    restaurant: 'Ocean Blue',
  },
  {
    id: 'td4',
    name: 'Paella',
    description: 'Spanish rice with seafood',
    image: '/burger.jpeg',
    price: 26.99,
    rating: 4.6,
    restaurant: 'Ocean Blue',
  },
];

const mockTrendingDish: Dish[] = [
  {
    id: 'trend1',
    name: 'Truffle Risotto',
    description: 'Creamy risotto with black truffle',
    image: '/burger.jpeg',
    price: 24.99,
    rating: 4.9,
    restaurant: 'Bella Italia',
  },
  {
    id: 'trend2',
    name: 'Wagyu Burger',
    description: 'Premium beef burger',
    image: '/chips.jpeg',
    price: 18.99,
    rating: 4.8,
    restaurant: 'Burger House',
  },
  {
    id: 'trend3',
    name: 'Sushi Platter',
    description: 'Assorted fresh sushi',
    image: '/salad.jpeg',
    price: 35.99,
    rating: 4.9,
    restaurant: 'Sakura Sushi',
  },
];

export default function LandingPage() {
  const searchParams = useSearchParams();
  const tag = searchParams.get('tag');

  return (
    <div className="w-full flex justify-center p-8">
      <div className="max-w-screen-2xl flex w-full flex-col gap-y-16">
        <LandingHeader tags={mockTags} />

        {tag ? (
          <TagSelectedLayout
            tag={tag}
            offers={mockOffers}
            dishes={mockDishes}
            restaurants={mockRestaurants}
            trendingRestaurant={mockTrendingRestaurant1}
            topDishesForTrendingRestaurant={mockTopDishesForTrendingRestaurant1}
            trendingDish={mockTrendingDish}
          />
        ) : (
          <NoTagLayout
            offers={mockOffers}
            dishes={mockDishes}
            restaurants={mockRestaurants}
            burgers={mockBurgers}
            dumplings={mockDumplings}
            chineseRestaurants={mockChineseRestaurants}
            coffees={mockCoffees}
            tacos={mockTacos}
            italianRestaurants={mockItalianRestaurants}
            indianRestaurants={mockIndianRestaurants}
            janpaneseRestaurants={mockJapaneseRestaurants}
            trendingRestaurant1={mockTrendingRestaurant1}
            topDishesForTrendingRestaurant1={mockTopDishesForTrendingRestaurant1}
            trendingRestaurant2={mockTrendingRestaurant2}
            topDishesForTrendingRestaurant2={mockTopDishesForTrendingRestaurant2}
            trendingDish={mockTrendingDish}
          />
        )}
      </div>
    </div>
  );
} 