'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ClockIcon } from '@heroicons/react/24/outline';
import { Badge } from '@/components/ui/badge';
import star from '@/assets/star.svg';
import Button from '@/components/ui/Button';
import ImageWrapper from '@/components/ui/ImageWrapper';

interface RestaurantCardProps {
  card: any;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ card }) => {
  const router = useRouter();

  const handleClick = () => {
    if (card && card.id) {
      router.push(`/restaurant/${card.id}`);
    }
  };

  const handleBookingClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (card && card.bookingLinks && card.bookingLinks[0]) {
      window.open(card.bookingLinks[0], '_blank');
    }
  };

  return (
    <div
      className={
        'flex flex-col border border-cardBorder rounded-3xl w-[23.75rem] h-[17.25rem] bg-white cursor-pointer'
      }
      onClick={handleClick}
    >
      <div className={'relative w-full min-h-[10rem]'}>
        {card.images && card.images[0] && (
          <ImageWrapper
            src={card.images[0]}
            alt={`${card.name} image`}
            className={'rounded-t-3xl object-cover h-full w-full'}
          />
        )}
      </div>
      <div className={'px-4 pb-4 pt-2 flex flex-col h-full'}>
        <div className={'flex flex-col text-left mb-2'}>
          <div className={'flex flex-col w-full'}>
            <div className={'flex flex-row gap-2 grow max-w-fit'}>
              <div
                className={
                  'font-nunito text-lg font-bold mb-0.5 truncate text-nowrap'
                }
              >
                {card.name}
              </div>
              <div className={'flex-row flex items-center gap-0.5'}>
                <img src={star} alt={'star'} className={'size-4'} />
                <p className={'font-montserrat text-sm text-contentPrimary'}>
                  {card.rating}
                </p>
              </div>
            </div>
            <div
              className={'flex justify-end flex-row gap-1 items-center shrink'}
            >
              <ClockIcon className={'size-3'} />
              <p className={'font-nunito text-xs font-semibold'}>
                {/*{card.distance}*/}
              </p>
            </div>
          </div>
          <p className={'text-xs font-montserrat font-light'}>
            {card.location ? `${card.location.region}, ${card.location.area}` : card.location || 'Location not available'}
          </p>
        </div>
        <div className={'grid grid-cols-2 w-full grow'}>
          <div className={'w-full flex justify-start items-end flex-row gap-1'}>
            {card.tags && card.tags.map((tag: string, index: number) => (
              <Badge key={index}>
                <p>{tag}</p>
              </Badge>
            ))}
          </div>
          <div className={'w-full flex justify-end flex-row gap-1 items-end'}>
            <Button
              onClick={handleBookingClick}
            >
              Book Online
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
