import React, { useState } from 'react';

interface RestaurantOfferCardProps {
  offer: Offer;
}

const RestaurantOfferCard: React.FC<RestaurantOfferCardProps> = ({ offer }) => {
  const [showPopup, setShowPopup] = useState(false);

  const showTimedPopup = (
    setPopup: React.Dispatch<React.SetStateAction<boolean>>,
    duration: number = 2000
  ) => {
    setPopup(true);
    setTimeout(() => setPopup(false), duration);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    showTimedPopup(setShowPopup);
  };

  const handleBuyOffer = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Add buy logic here, e.g., add to cart, open modal, etc.
    showTimedPopup(setShowPopup);
  };

  return (
    <div className="w-[275px] h-[250px] rounded-lg overflow-hidden shadow-sm">
      {/* Main card container */}
      <div
        className="relative h-full w-full bg-center bg-cover"
        style={{
          backgroundImage: offer.image ? `url(${offer.image})` : 'none',
          backgroundColor: offer.image ? 'transparent' : '#f0f0f0',
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>

        {/* No image fallback */}
        {!offer.image && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        {/* Popup */}
        {showPopup && (
          <div className="absolute top-2 right-2 bg-green-600 text-white px-3 py-1 rounded text-sm shadow-lg z-10">
            Offer added to cart
          </div>
        )}

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-2 leading-tight">
          <div className="text-white space-y-0.5">
            <div className="font-bold text-xl">20% Off</div>
            <div className="font-medium text-xl">Lunch-Time Order</div>
            <div
              onClick={handleAddToCart}
              className="text-sm cursor-pointer hover:underline"
            >
              view details
            </div>
          </div>

          <div>
            <button
              onClick={handleBuyOffer}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3.5 rounded-lg font-medium text-base"
            >
              Buy Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantOfferCard;
