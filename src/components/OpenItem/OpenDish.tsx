import { useEffect, useState } from 'react';

import { api } from '@/config/api.ts';
import star from '@/assets/star.svg';
import { Badge } from '@/components/ui/badge';
import BackButton from '@/components/ui/BackButton';
import ImageWrapper from '@/components/ui/ImageWrapper.tsx';
import DishCard from '@/components/cards/DishCard.tsx';

const OpenDish = () => {
  const { dishId } = useParams<{ dishId: string }>();
  const [dish, setDish] = useState<Dish | null>(null);
  const [topDishes, setTopDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDish = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/dishes/${dishId}`);
        setDish(response.data.data);
      } catch (err) {
        setError('Failed to fetch dish data');
        console.error('Error fetching dish:', err);
      } finally {
        setLoading(false);
      }
    };

    if (dishId) {
      fetchDish();
    }
  }, [dishId]);

  useEffect(() => {
    const fetchTopDishes = async () => {
      if (!dish?.restaurantId) return;

      try {
        const response = await api.get(
          `/dishes/top?restaurantId=${dish.restaurantId}&topNum=2`
        );
        setTopDishes(response.data.data);
      } catch (err) {
        console.error('Error fetching top dishes:', err);
      }
    };

    fetchTopDishes();
  }, [dish?.restaurantId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!dish) return <div>No dish data found</div>;

  return (
    <div>
      <div className="flex-col">
        <div className="w-full flex flex-col justify-start flex-grow px-4 py-20 font-poppins ml-40">
          <div className="max-w-2xl">
            <BackButton />
          </div>

          <div className="grid grid-cols-2 gap-10 w-screen h-[985px]">
            <ImageWrapper
              src={dish.images && dish.images[0]}
              alt="dish image"
              className="object-cover w-full h-full"
            />

            <div className="flex flex-col h-full justify-between">
              <div className={'flex-col flex'}>
                <div className="flex items-center">
                  <h2 className="font-montserrat text-[34px] font-bold">
                    {dish.dishName}
                  </h2>
                  <img src={star} alt="star" className="mt-2 ml-4" />
                  <span className="text-lg mt-2 ml-1">{dish.rating}</span>
                </div>
                <p className="font-poppins mb-4 truncate">
                  {dish.location.region + ', ' + dish.location.area}
                </p>
                <div className="flex gap-2 mb-8">
                  {dish.tags.map((cuisine) => (
                    <Badge key={cuisine}>{cuisine}</Badge>
                  ))}
                </div>
                <div className="flex flex-col gap-4 mb-4 ">
                  <h3 className="font-poppins text-[14px] font-medium leading-[21px] text-left">
                    About
                  </h3>
                  <p className="font-poppins text-[14px] font-medium leading-[21px]">
                    {dish.description}
                  </p>
                </div>
                <div className="flex gap-2 mb-8">
                  {dish.tags.map((cuisine) => (
                    <Badge key={cuisine}>{cuisine}</Badge>
                  ))}
                </div>
              </div>
              <div className={''}>
                {topDishes.length > 0 && (
                  <div className="text-[#000000] text-sm whitespace-normal min-w-[400px] max-w-[500px] mb-4 flex flex-col">
                    <h3 className="font-poppins text-[18px] font-medium mb-4">
                      Top Dishes from this Restaurant
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {topDishes.map((topDish, index) => (
                        <DishCard card={topDish} key={index} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenDish;
