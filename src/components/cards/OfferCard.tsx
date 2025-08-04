'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import star from '@/assets/star.svg';
import Button from '@/components/ui/Button';
import ImageWrapper from '@/components/ui/ImageWrapper';
import { currencyCodeToSymbol } from '@/lib/utils';

interface OfferCardProps {
  card: any;
}

const OfferCard: React.FC<OfferCardProps> = ({ card }) => {
  const router = useRouter();
  
  const handleClick = () => {
    if (card && card.id) {
      router.push(`/offers/${card.id}`);
    }
  };

  return (
    <div
      className={
        'flex flex-col rounded-2xl w-[23.75rem] h-[18.25rem] bg-white cursor-pointer'
      }
      onClick={handleClick}
    >
      <div className={'relative w-full min-h-40'}>
        <ImageWrapper
          src={card.image}
          alt={`${card.title || 'Offer'} image`}
          className={'rounded-t-2xl object-cover h-full w-full'}
        />
        {card.discountedPrice && (
          <div
            className={
              'absolute h-8 rounded-tr-2xl rounded-bl-2xl bg-greenKulaa text-white text-xs top-0 right-0 py-2 px-4 flex items-center justify-center font-nunito font-bold'
            }
          >
            <p className={'text-xs font-montserrat font-light'}>
              {card.originalPrice === 0 || card.discountedPrice === 0
                ? 'No Discount'
                : `${((card.discountedPrice / card.originalPrice) * 100).toFixed(0)}% OFF`}
            </p>
          </div>
        )}
      </div>
      <div
        className={
          'px-4 pb-4 pt-2 flex flex-col grow rounded-b-2xl border-b border-x border-cardBorder'
        }
      >
        <div className={'flex flex-col text-left mb-2'}>
          <div className="flex flex-row items-start mb-0.5 font-poppins text-sm font-medium leading-none">
            <p className="text-contentPrimary whitespace-normal break-words text-nowrap">
              {card.restaurantName || 'Restaurant'},&nbsp;
            </p>
            <p className="text-xs font-montserrat font-light whitespace-normal truncate text-nowrap">
              {card.location ? `${card.location.region}, ${card.location.area}` : 'Location not available'}
            </p>
            <div className="flex-row flex items-center gap-0.5 ml-4">
              <img src={star} alt={'star'} className="w-4 h-4" />
              <p className="font-montserrat text-contentPrimary">
                {card.rating !== null ? card.rating : 0}
              </p>
            </div>
          </div>

          <p className="text-lg font-nunito font-bold truncate overflow-hidden whitespace-nowrap max-w-full">
            {card.description || card.title || 'Special Offer'}
          </p>
        </div>
        <div className={'grid grid-cols-2 w-full grow'}>
          <div className={'w-full flex justify-end items-start flex-col'}>
            <p
              className={
                'font-light text-sm text-contentPrimary opacity-45 leading-none mb-0.5 line-through'
              }
            >
              {currencyCodeToSymbol(card.currency || 'GBP')}
              {card.originalPrice || card.price}
            </p>
            <p
              className={
                'font-semibold font-montserrat text-xl text-greenKulaa leading-none'
              }
            >
              {currencyCodeToSymbol(card.currency || 'GBP')}
              {card.discountedPrice || card.price}
            </p>
          </div>
          <div className={'w-full flex justify-end flex-row gap-1 items-end'}>
            <Button>Claim</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
