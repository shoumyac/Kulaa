import BackButton from '@/components/ui/BackButton.tsx';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import star from '@/assets/star.svg';
import ButtonRestaurant from '@/components/ui/ButtonRestaurant.tsx';

import { api } from '@/config/api.ts';
import OfferCard from '@/components/cards/RestaurantOfferCard.tsx';
import CardRowContainer from '@/components/landing/CardRowContainer.tsx';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Box from '@mui/material/Box';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Star } from '@mui/icons-material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PinDropIcon from '@mui/icons-material/PinDrop';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RiceBowlIcon from '@mui/icons-material/RiceBowl';
import ReviewCard from '../cards/ReviewCard';
import BookingPopup from '../Booking/BookingPopup';

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  email: string;
  location: {
    area: string;
    region: string;
  };
  phone: string;
  openingHours: string;
  images: string[];
  tags: string[];
  rating: number;
  bookingLinks: string[];
  category: string;
  zipCode: string;
  description: string;
  latitude: number;
  longitude: number;
}

type TabValue = 'about' | 'menu';

function toRadian(degree: number) {
  return degree * (Math.PI / 180);
}

function getDistance(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number
): number {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = toRadian(latitude2 - latitude1);
  const dLon = toRadian(longitude2 - longitude1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadian(latitude1)) *
      Math.cos(toRadian(latitude2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in kilometers
}

interface CarouselImage {
  id: string;
  url: string;
}

function TabPanel({
  children,
  value,
  index,
}: {
  children: React.ReactNode;
  value: TabValue;
  index: TabValue;
}) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

const OpenRestaurant: React.FC = () => {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [, setTopDishes] = useState<Dish[]>([]);
  const [topOffers, setTopOffers] = useState<Offer[]>([]);

  const [value, setValue] = useState<TabValue>('about');
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [statusOpenHours, setStatusOpenHours] = useState<
    'Open' | 'Closing Soon' | 'Closed'
  >('Closed');
  const [distance, setDistance] = useState<string | null>(null);
  const [topReviews, setTopReviews] = useState<Post[]>([]);
  const [isBookingPopupOpen, setBookingPopupOpen] = useState<boolean>(false);
  const [readMore, setReadMore] = useState(false);
  const toggleReadMore = () => setReadMore(!readMore);
  const nullReview = useMemo(() => {
    return {
      id: '',
      authId: '',
      title: '',
      dishId: '',
      restaurantId: '',
      tags: [''],
      content: 'No review for this restaurant yet.',
      createdAt: '',
      updatedAt: '',
      images: [''],
      negativeReview: '',
      positiveReview: '',
      videoURL: '',
      rating: 0,
      beLikedBy: [''],
    };
  }, []);

  const handleChange = (_event: React.SyntheticEvent, newValue: TabValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    const fetchTopDishes = async () => {
      if (!restaurantId) return;

      try {
        const response = await api.get(
          `/dishes/top?restaurantId=${restaurantId}&topNum=2`
        );
        setTopDishes(response.data.data);
      } catch (err) {
        console.error('Error fetching top dishes:', err);
      }
    };
    const fetchTopOffers = async () => {
      if (!restaurantId) return;

      try {
        const response = await api.get(
          `offers/restaurant/6631d7106383784644deb4b3?topNum=3`
        );
        setTopOffers(response.data.data);
      } catch (err) {
        console.error('Error fetching top dishes:', err);
      }
    };
    const fetchTopReviews = async () => {
      if (!restaurantId) return;

      try {
        const response = await api.get(
          `posts/getTenBestRestaurantPosts/${restaurantId}`
        );
        if (response.data.data.length > 0) {
          setTopReviews(response.data.data);
        } else {
          setTopReviews([nullReview]);
        }
      } catch (err) {
        console.error('Error fetching top reviews:', err);
      }
    };

    fetchTopDishes();
    fetchTopOffers();
    fetchTopReviews();
  }, [restaurantId, nullReview]);

  // Fetch restaurant data
  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/restaurants/${restaurantId}`);
        setRestaurant(response.data.data);
      } catch (err) {
        setError('Failed to fetch restaurant data');
        console.error('Error fetching restaurant:', err);
      } finally {
        setLoading(false);
      }
    };
    if (restaurantId) {
      fetchRestaurant();
    }
  }, [restaurantId]);

  // Fetch restaurant distance
  useEffect(() => {
    if (!restaurant) return;
    if (!navigator.geolocation) {
      setDistance('Geolocation is not supported by this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (coordinate) => {
        const km = getDistance(
          coordinate.coords.latitude,
          coordinate.coords.longitude,
          restaurant.latitude,
          restaurant.longitude
        );
        setDistance(`${km.toFixed(2)} km`);
      },
      () => {
        setDistance(`Error getting location`);
      }
    );
  }, [restaurant]);

  // Fetch restaurant opening hours
  useEffect(() => {
    //let status: "Open" | "Closing Soon" | "Closed" = "Closed";
    if (!restaurant?.openingHours?.[0]) {
      setStatusOpenHours('Closed');
      return;
    }

    const raw = restaurant.openingHours[0];
    // Extract the part after the day (e.g., "Mon 11:00 AM - 9:00 PM" => "11:00 AM - 9:00 PM")
    const timeRange = raw.replace(/^\w+\s/, '').trim();
    const [openStr, closeStr] = timeRange.split('-').map((s) => s.trim());

    const now = new Date();

    const parseTime = (timeStr: string) => {
      const [time, modifier] = timeStr.split(' ');
      let [hours] = time.split(':').map(Number);

      if (modifier === 'PM' && hours < 12) hours += 12;
      if (modifier === 'AM' && hours === 12) hours = 0;

      return { hours };
    };

    const { hours: oh } = parseTime(openStr);
    const { hours: ch } = parseTime(closeStr);

    const openTime = new Date(now);
    openTime.setHours(oh, 0, 0, 0);
    const closeTime = new Date(now);
    closeTime.setHours(ch, 0, 0, 0);

    if (now < openTime || now >= closeTime) {
      setStatusOpenHours('Closed');
    } else {
      const minutesUntilClose = Math.floor(
        (closeTime.getTime() - now.getTime()) / 60000
      );
      setStatusOpenHours(minutesUntilClose <= 30 ? 'Closing Soon' : 'Open');
    }
  }, [restaurant?.openingHours]);

  // Fetch all images and convert them to blob URLs
  const fetchImages = async () => {
    if (restaurant && restaurant.images && restaurant.images.length > 0) {
      try {
        const fetchedImages: CarouselImage[] = [];
        for (let i = 0; i < restaurant.images.length; i++) {
          const imageId = restaurant.images[i];
          const response = await api.get(`/files/${imageId}`, {
            responseType: 'blob',
          });
          const blobUrl = URL.createObjectURL(response.data);
          fetchedImages.push({ id: imageId, url: blobUrl });
        }
        setImages(fetchedImages);
      } catch (error) {
        console.error('Failed to fetch images:', error);
        setImages([]);
      }
    } else {
      setImages([]);
    }
  };

  useEffect(() => {
    fetchImages();
    return () => {
      // Cleanup created URLs
      images.forEach((img) => URL.revokeObjectURL(img.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restaurant?.images]);

  // Update carousel when images change
  useEffect(() => {
    if (images.length > 0) {
      const newIndex = Math.min(currentIndex, images.length - 1);
      setCurrentIndex(newIndex);
    } else {
      setCurrentIndex(0);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!restaurant) return <div>No restaurant data found</div>;

  return (
    /*<div className={'flex flex-row items-center w-full justify-center px-4'}>*/
    <div className="flex h-screen">
      <main className="flex-1 p-8 overflow-auto">
        {/*<div className={'flex flex-col items-center w-full max-w-[1200px] mx-20 gap-8'}>*/}
        {/* Back Button*/}
        <div className={'flex flex-row justify-start w-full '}>
          <BackButton />
        </div>
        {/* Restaurant Name*/}
        <div className={'flex-row flex items-center gap-1 ml-4 mb-1'}>
          <p
            className={
              'text-[2.125rem] text-contentPrimary font-semibold font-montserrat'
            }
          >
            {restaurant.name}
          </p>
        </div>
        <div className={'flex items-center divide-x divide-gray-300 mb-2'}>
          {/* Restaurant Rating*/}
          <div className={'flex items-center px-4'}>
            {/*<img src={star} alt={'star'} className={'size-4'}/>*/}
            {/*<h4>⭐ {restaurant.rating} </h4>*/}
            <img src={star} alt={'star'} className={'size-4'} />
            <h4 className={' text-sm font-poppins text-gray-500'}>
              {' '}
              {restaurant.rating}{' '}
            </h4>
          </div>
          {/* Distance*/}
          <div className={'flex items-center px-4'}>
            <LocationOnIcon sx={{ color: 'purple', fontSize: 20 }} />
            <span className={' text-sm font-poppins text-gray-500'}>
              {distance} from you
            </span>
          </div>
          {/* Restaurant Address*/}
          <div className={'flex items-center px-4'}>
            {/*<h4>{restaurant.location.area}, {restaurant.location.region}</h4>*/}
            <PinDropIcon sx={{ color: 'purple', fontSize: 20 }} />
            <span className={' text-sm font-poppins text-gray-500'}>
              {restaurant.address}
            </span>
          </div>
          {/* Restaurant Opening Hours*/}
          <div className={'flex items-center px-4'}>
            {/*<h4>{restaurant.openingHours}</h4>*/}
            <AccessTimeIcon sx={{ color: 'purple', fontSize: 20 }} />
            <span className={' text-sm font-poppins text-gray-500'}>
              {restaurant.openingHours?.[0] || '-'}
            </span>
          </div>
          {/* Restaurant Open Status*/}
          <div className={'flex items-center px-4'}>
            <span
              className={`
                                inline-block px-3 py-1 rounded-full text-sm font-medium border-2
                                ${
                                  statusOpenHours === 'Open'
                                    ? 'border-green-500 text-green-500'
                                    : statusOpenHours === 'Closing Soon'
                                      ? 'border-yellow-500 text-yellow-500'
                                      : 'border-red-500 text-red-500'
                                }
                            `}
            >
              {statusOpenHours}
            </span>
          </div>
        </div>
        <div>
          {/* Image Carousel Section */}
          <div className="relative ml-4">
            {images.length === 0 ? (
              <div className="w-full h-[300px] bg-gray-200 flex items-center justify-center text-gray-500">
                No Image Available
              </div>
            ) : (
              <div
                className="relative w-full aspect-[12/6] rounded-xl overflow-hidden"
                key={restaurantId}
              >
                <img
                  src={images[currentIndex].url}
                  alt="Restaurant Image"
                  className="w-full h-full object-cover"
                />
                {/* Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-100/60 text-gray-600 hover:bg-gray-200 hover:text-gray-800 p-1 rounded-full shadow-md"
                      onClick={handlePrevious}
                    >
                      <ChevronLeftIcon className="w-6 h-6" />
                    </button>
                    <button
                      className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-100/60 text-gray-600 hover:bg-gray-200 hover:text-gray-800 p-1 rounded-full shadow-md"
                      onClick={handleNext}
                    >
                      <ChevronRightIcon className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        <div className={'flex-row flex items-center gap-1 ml-4 mb-2 mt-2'}>
          <Paper
            square
            elevation={0}
            className={
              'flex flex-row justify-start w-full border-none shadow-none'
            }
          >
            <Tabs
              value={value}
              onChange={handleChange}
              textColor="secondary"
              indicatorColor="secondary"
            >
              {/* Overview & Rating*/}
              <Tab
                value="about"
                label={
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Star sx={{ color: 'purple', fontSize: 20 }} />
                    Overview & Rating
                  </Box>
                }
                sx={{
                  textTransform: 'none',
                  '&.Mui-selected': {
                    fontWeight: 'bold',
                  },
                }}
              />
              {/* Menu*/}
              <Tab
                value="menu"
                label={
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <RiceBowlIcon sx={{ color: 'purple', fontSize: 20 }} /> Menu
                  </Box>
                }
                sx={{
                  textTransform: 'none',
                  '&.Mui-selected': {
                    fontWeight: 'bold',
                  },
                }}
              />
            </Tabs>
          </Paper>
          {/* Book Button*/}
          <div className={'grow flex justify-end h-10 font-montserrat'}>
            <ButtonRestaurant
              style={{ fontSize: '16px' }}
              onClick={() => {
                const bookingLinks = restaurant?.bookingLinks;
                if (Array.isArray(bookingLinks) && bookingLinks.length > 0) {
                  window.location.href = bookingLinks[0];
                } else {
                  setBookingPopupOpen(true);
                }
              }}
            >
              Book
            </ButtonRestaurant>
          </div>
        </div>
        {/*Tab Panel*/}
        <div>
          <TabPanel value={value} index="about">
            <div className={'flex flex-col gap-4'}>
              <h3 className="font-montserrat text-[24px] font-semibold ">
                About
              </h3>
              <p className={'text-contentSecondary'}>
                {readMore || restaurant.description.length <= 200
                  ? restaurant.description
                  : `${restaurant.description.slice(0, 200)}...`}
              </p>
              {restaurant.description.length > 200 && (
                <span
                  onClick={toggleReadMore}
                  className="text-purple-600 text-sm cursor-pointer underline mt-1 inline-block"
                >
                  {readMore ? 'read less' : 'read more'}
                </span>
              )}
              {/* Reviews */}
              <div className={'min-w-full max-w-[1200px]'}>
                {topReviews && topReviews.length > 0 && (
                  <CardRowContainer
                    title="Restaurant Reviews"
                    titleFontSize={24}
                    titleFont="font-semibold font-montserrat"
                    titleGap={6}
                  >
                    {topReviews.map((topReviews, index) => (
                      <div key={index}>
                        <ReviewCard card={topReviews} />
                      </div>
                    ))}
                  </CardRowContainer>
                )}
              </div>
              {topOffers && topOffers.length > 0 && (
                <CardRowContainer
                  title="Special Offers"
                  description="Take advantage of these special offers"
                >
                  {topOffers.map((topOffers, index) => (
                    <OfferCard offer={topOffers} key={index} />
                  ))}
                </CardRowContainer>
              )}
            </div>
          </TabPanel>
          <TabPanel value={value} index="menu">
            <div className={'flex flex-col gap-4'}>
              <h2 className={'text-contentPrimary'}>Coming Soon</h2>
            </div>
          </TabPanel>
        </div>
        <div className={'min-w-full mt-20'}></div>
      </main>
      {/* Popup Section */}
      <BookingPopup
        isOpen={isBookingPopupOpen}
        onClose={() => setBookingPopupOpen(false)}
        phone={restaurant.phone}
      />
    </div>
  );
};
export default OpenRestaurant;
