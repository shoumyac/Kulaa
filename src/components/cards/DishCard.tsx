'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ClockIcon } from '@heroicons/react/24/outline';
import { currencyCodeToSymbol } from '@/lib/utils';
import ImageWrapper from '@/components/ui/ImageWrapper';

interface DishCardProps {
  card: any | null; // Handle null or undefined card props
}

const DishCard: React.FC<DishCardProps> = ({ card }) => {
  const router = useRouter();

  const handleClick = () => {
    if (card && card.id) {
      router.push(`/dish/${card.id}`);
    }
  };

  if (!card) {
    // If card data is not available, return a fallback
    return (
      <div className="flex flex-col rounded-2xl w-[15.25rem] h-[17.25rem] bg-gray-200 items-center justify-center">
        <span className="text-gray-500">Dish details unavailable</span>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col rounded-2xl w-[15.25rem] h-[17.25rem] bg-white cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative w-full min-h-[10rem]">
        {Array.isArray(card.images) && card.images.length > 0 ? (
          <ImageWrapper
            src={card.images[0]}
            alt="Dish image"
            className="rounded-t-2xl object-cover h-full w-full"
          />
        ) : (
          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-500 text-sm">No Image Available</span>
          </div>
        )}
        <div className="absolute rounded-tr-2xl rounded-bl-2xl bg-purpleKulaa text-white text-2xs top-0 right-0 py-2 px-4 flex items-center justify-center font-nunito font-bold">
          KULAA RECOMMENDS
        </div>
        {card.restaurantLogo && (
          <div className="absolute size-8 bottom-0 m-2">
            <img
              src={card.restaurantLogo}
              alt="Restaurant logo"
              className="rounded-full object-cover size-8"
            />
          </div>
        )}
      </div>
      <div className="flex flex-col rounded-b-2xl border-b border-x border-cardBorder h-full">
        <div className="px-2 flex flex-col text-left">
          <p className="font-nunito text-lg font-bold truncate text-nowrap">
            {card.dishName || card.name || 'Unknown Dish'}
          </p>
          <p className="text-sm font-montserrat font-medium truncate text-nowrap">
            {card.restaurantName || card.restaurant || 'Unknown Restaurant'}
          </p>
          <p className="text-2xs font-montserrat font-light truncate text-nowrap">
            {card.restaurantAddress || card.location || 'Address not available'}
          </p>
        </div>
        <div className="grid grid-cols-2 w-full px-2 grow">
          <div className="w-full flex justify-start items-center">
            <p className="text-purpleKulaa font-montserrat font-semibold text-xl">
              {currencyCodeToSymbol(card.currency || 'GBP')}
              {card.price || 'N/A'}
            </p>
          </div>
          <div className="w-full flex justify-end flex-row gap-1 items-center h-full">
            <ClockIcon className="size-3" />
            <p className="font-nunito text-xs font-semibold">
              {/* {card.distance} */}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
