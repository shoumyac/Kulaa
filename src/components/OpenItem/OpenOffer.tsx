import OfferCard from '@/components/cards/OfferCard.tsx';
import BackButton from '@/components/ui/BackButton.tsx';
import React, { useEffect, useState } from 'react';

import { api } from '@/config/api.ts';
import ImageWrapper from '@/components/ui/ImageWrapper.tsx';

const OpenOffer: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<Offer | null>();
  const { offerId } = useParams<{ offerId: string }>();
  const [offerList, setOfferList] = useState<Offer[] | null>([]);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        //   console.log(offerId);
        setLoading(true);
        const response = await api.get(`/offers/${offerId}`);
        const OfferListresponse = await api.get('/offers/randomGet');
        // console.log(response);
        setOffer(response.data.data);
        setOfferList(OfferListresponse.data.data);
        // console.log("==="+OfferListresponse.data.data);
      } catch (err) {
        setError('Failed to fetch Offer data');
        console.error('Error fetching Offer:', err);
      } finally {
        setLoading(false);
      }
    };

    if (offerId) {
      fetchOffer();
    }
  }, [offerId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!offer) return <div>No offer data found</div>;

  return (
    <div>
      <div className="container mx-auto px-4 py-8 w-[1200px]">
        <BackButton />

        <div className="bg-white mb-8">
          <div className="relative">
            <ImageWrapper
              src={offer.imageUrl}
              alt={offer.title}
              className="w-full h-[532px] object-cover rounded-lg"
            />
            <div className="absolute top-0 right-[-10px] bg-[#63C273] text-white px-3 py-5 text-sm font-bold rounded-tr-lg rounded-bl-lg">
              {offer.originalPrice === 0 || offer.discountedPrice === 0
                ? 'No Discount'
                : `${((offer.discountedPrice / offer.originalPrice) * 100).toFixed(0)}% OFF`}
            </div>
          </div>
          <div className="py-2">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-[34px] font-bold">{offer.title}</h1>
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="ml-1">{offer.rating}</span>
                  </div>
                </div>

                <p className="text-[#8B8686] text-[18px]">
                  {offer.location.region + ', ' + offer.location.area}
                  {}
                </p>
              </div>

              <button className="bg-[#8039DD] text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-300">
                Claim Offer
              </button>
            </div>
            <h2 className="text-[20px] font-semibold mb-2">
              Spend £{offer.originalPrice} & Receive £{offer.discountedPrice} In
              Food & Drink
            </h2>
            <h3 className="text-[14px] text-black mb-2 font-bold">About</h3>
            <p className="text-[#9C9C9C] mb-4 text-[14px] pr-[100px]">
              {offer.description}
            </p>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="line-through text-[#0000005f]">
                  £{offer.originalPrice}
                </span>
                <span className="text-[24px] font-bold ml-6 text-[#029D1B]">
                  £{offer.discountedPrice}
                </span>
              </div>
            </div>
            <h3 className="text-[14px] text-black mb-2 font-bold">
              Terms & Conditions
            </h3>
            <p className="text-[#9C9C9C] mb-4 text-[14px] pr-[100px]">
              {offer.termsAndConditions} {}
            </p>
            <h3 className="text-[14px] text-black mb-2 font-bold">Available</h3>
            <p className="text-[#9C9C9C] mb-4 text-[14px] pr-[100px]">
              {offer.available} {}
            </p>
            <h3 className="text-[14px] text-black mb-2 font-bold">Booking</h3>
            <p className="text-[#9C9C9C] mb-4 text-[14px] pr-[100px]">
              {offer.booking} {}
            </p>
          </div>
        </div>
        {offerList && offerList.length > 0 && (
          <>
            <h2 className="text-[34px] font-bold mb-4 mt-16">Special Offers</h2>
            <div className="flex gap-4">
              {offerList.map((card, index) => (
                <div key={index}>
                  <OfferCard card={card} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OpenOffer;
