import React from 'react';
import { Star, ThumbsUp } from 'lucide-react';

interface DishCardProps {
  name: string;
  description: string;
  price: string;
  rating: number;
  location: string;
  area: string;
  city: string;
  imageUrl: string;
  onLike?: () => void;
}

const DishCard: React.FC<DishCardProps> = ({
  name,
  description,
  price,
  rating,
  location,
  area,
  city,
  imageUrl,
  onLike,
}) => {
  return (
    <div className="rounded-lg overflow-hidden border bg-white">
      <div className="relative p-4">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-48 object-cover rounded-lg bg-gray-400"
        />
        <div className="absolute top-7 left-6 bg-purple-600 text-white px-2 py-1 rounded-full flex items-center text-sm">
          <span className="mr-1">
            <Star className="fill-white w-4 h-4" />
          </span>{' '}
          {rating.toFixed(1)}
        </div>
        <button
          onClick={onLike}
          className="absolute top-6 right-6 bg-purple-600 text-white p-2 rounded-full border-2 border-white"
        >
          <ThumbsUp className="w-5 h-5 text-white" />
        </button>
      </div>
      <div className="pb-4 px-4">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="text-gray-600">{description}</p>
        <p className="text-xl font-bold mt-2">{price}</p>
        <div className="flex space-x-3 mt-2">
          <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-full">
            <div className="w-6 h-6 rounded-full overflow-hidden">
              <img
                width={32}
                height={32}
                className="object-cover bg-gray-200"
              />
            </div>
            <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
            <span className="text-sm text-gray-500">4.9</span>
          </div>

          <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-full">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img
                width={32}
                height={32}
                className="object-cover bg-gray-200"
              />
            </div>
            <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
            <span className="text-sm text-gray-500">4.9</span>
          </div>
        </div>
        <div className="flex items-center mt-2 text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>
            {location}, {area}, {city}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
