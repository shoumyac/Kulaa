import React, { useEffect, useState, useCallback } from 'react';
import accountIcon from '@/assets/account.png';
import { api } from '@/config/api';
import RatingStars from '../ui/ratingStars.tsx';

interface ReviewCardProps {
  card: Post;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ card }) => {
  const [userName, setUserName] = useState<string>('Anonymous');
  const fetchUserName = useCallback(async () => {
    try {
      const userResponse = await api.get(`/users/${card.authId}`);
      setUserName(userResponse.data.data.username || 'Anonymous');
    } catch (error) {
      console.error('Failed to fetch username:', error);
    }
  }, [card.authId]);

  useEffect(() => {
    fetchUserName();
  }, [card.authId, fetchUserName]);

  return (
    <div
      className={
        'flex flex-col rounded-2xl w-[23.75rem] bg-white cursor-pointer'
      }
    >
      <div
        className={
          'px-4 pb-4 pt-2 flex flex-col grow rounded-2xl border border-cardBorder max-h-[10rem] overflow-y-auto'
        }
      >
        <div className={'flex flex-col text-left mb-2'}>
          <div className="flex flex-row items-center mb-0.5 font-poppins text-sm font-medium leading-none">
            <div className="w-10">
              <img
                src={accountIcon}
                alt="Default avatar"
                className="w-8 h-8 rounded-full"
              />
            </div>
            <div className="w-2/3">
              <p className="text-contentPrimary truncate overflow-hidden whitespace-normal break-words text-nowrap">
                {userName}
              </p>
            </div>
            <div className="flex-row flex items-center gap-0.5 ml-4 w-1/6">
              <RatingStars rating={card.rating}></RatingStars>
            </div>
          </div>
          <div className="p-2 pt-4">
            <p className="text-base font-nunito overflow-auto whitespace-normal max-w-full">
              {card.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
