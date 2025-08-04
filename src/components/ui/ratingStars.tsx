import React from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa6';

interface RatingStarsProps {
  rating: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating }) => {
  const totalStars = 5;
  const starColor = 'fill-[#E5B53B]';
  const starSize = 'h-3 w-3';

  // normalize the rating value to exclude negative ratings or more than 5
  const normalizedRating = Math.max(0, Math.min(rating, totalStars));

  const fullStars = Math.floor(normalizedRating);
  const fractionalStar = normalizedRating - fullStars;

  return (
    <div>
      <div className="flex ">
        {[...new Array(totalStars)].map((_, index) => {
          const starClass = `${starColor} ${starSize}`;

          if (index < fullStars) {
            return <FaStar key={index} className={starClass} />;
          } else if (index === fullStars && fractionalStar > 0) {
            return (
              <div key={index} className={`relative inline-block ${starSize}`}>
                <FaRegStar className={`${starClass}`} />
                <div
                  className="absolute top-0 left-0 h-full overflow-hidden"
                  style={{ width: `${100 * fractionalStar}%` }}
                >
                  <FaStar className={`${starClass}`} />
                </div>
              </div>
            );
          } else {
            return <FaRegStar key={index} className={`${starClass}`} />;
          }
        })}
      </div>
    </div>
  );
};

export default RatingStars;
