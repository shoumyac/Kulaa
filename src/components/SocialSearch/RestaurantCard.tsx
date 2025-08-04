import React from 'react';
import { Star, MapPin, ThumbsUp } from 'lucide-react';

interface TopDishItemProps {
  imageUrl: string;
  name: string;
  rating: number;
  isLiked?: boolean;
}

const TopDishItemDisplay: React.FC<TopDishItemProps> = ({
  imageUrl,
  name,
  rating,
  isLiked,
}) => {
  return (
    <div className="relative w-36 flex-shrink-0">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-36 object-cover rounded-lg bg-gray-300"
      />
      <div className="absolute top-2 left-2 bg-purple-600  text-white px-2 py-1 rounded-full flex items-center text-xs">
        <Star className="fill-yellow-400 stroke-yellow-400 w-3 h-3 mr-1" />
        {rating.toFixed(1)}
      </div>
      {isLiked && (
        <div className="absolute top-2 right-2 bg-purple-600 text-white p-1.5 rounded-full">
          <ThumbsUp className="w-4 h-4" />
        </div>
      )}

      <p className="text-sm font-semibold mt-1.5 text-center text-gray-800">
        {name}
      </p>
    </div>
  );
};

interface RestaurantCardProps {
  restaurantName: string;
  cuisineType: string;
  priceRange: string;
  location: string;
  mainImageUrl: string;
  mainRating: number;
  topDishes: TopDishItemProps[];
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurantName,
  cuisineType,
  priceRange,
  location,
  mainImageUrl,
  mainRating,
  topDishes,
}) => {
  // Placeholder data for demonstration if not provided
  const displayData: RestaurantCardProps = {
    restaurantName: restaurantName || 'Mie Gacoan Jimbaran',
    cuisineType: cuisineType || 'Italian',
    priceRange: priceRange || '$',
    location: location || 'Jimbaran, Bali',
    mainImageUrl:
      mainImageUrl ||
      'https://via.placeholder.com/600x300.png?text=Restaurant+Image',
    mainRating: mainRating || 4.9,
    topDishes: topDishes || [
      {
        imageUrl: 'https://via.placeholder.com/150.png?text=Dish+1',
        name: 'Egg Noodle',
        rating: 4.9,
      },
      {
        imageUrl: 'https://via.placeholder.com/150.png?text=Dish+2',
        name: 'Egg Noodle',
        rating: 4.8,
        isLiked: true,
      },
      {
        imageUrl: 'https://via.placeholder.com/150.png?text=Dish+3',
        name: 'Egg Noodle',
        rating: 4.7,
        hasUserAvatar: true,
        userAvatarUrl: 'https://via.placeholder.com/30.png?text=User',
      },
      {
        imageUrl: 'https://via.placeholder.com/150.png?text=Dish+4',
        name: 'Egg Noodle',
        rating: 4.6,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl border overflow-hidden w-full  mx-auto font-sans">
      <div className="relative p-4">
        <img
          src={displayData.mainImageUrl}
          alt={displayData.restaurantName}
          className="w-full h-48 object-cover bg-gray-200 rounded-lg"
        />
        <div className="absolute top-6 left-6 bg-black bg-opacity-60 text-white px-3 py-1.5 rounded-full flex items-center text-sm font-semibold">
          <Star className="fill-yellow-400 stroke-yellow-400 w-4 h-4 mr-1.5" />
          {displayData.mainRating.toFixed(1)}
        </div>
      </div>

      <div className="px-5 pb-2">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {displayData.restaurantName}
            </h2>
            <p className="text-sm text-gray-600">
              {displayData.cuisineType} &bull; {displayData.priceRange}
            </p>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <MapPin className="w-4 h-4 mr-1.5 text-gray-400" />
              {displayData.location}
            </div>
          </div>
          <button className="bg-purple-600 text-white font-semibold px-6 py-2.5 rounded-lg text-sm hover:bg-purple-700 transition duration-150">
            Book
          </button>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-3 border-t pt-2">
          Top Dishes
        </h3>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          {displayData.topDishes.map((dish, index) => (
            <TopDishItemDisplay key={index} {...dish} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
