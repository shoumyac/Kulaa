import React, { useState, useEffect } from 'react';

import DishCard from '../cards/DishCard';
import RestaurantCard from '@/components/cards/RestaurantCard';
import { api } from '@/config/api';
import ImageWrapper from '@/components/ui/ImageWrapper.tsx';

interface Area {
  id: string;
  areaName: string;
  region: string;
  image: string;
  content: string;
}

const SeoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [area, setArea] = useState<Area | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch area data
        const areaResponse = await api.get(`/areas/${id}`);
        const areaData = areaResponse.data.data;
        setArea(areaData);

        // Fetch dishes and restaurants in parallel using the area name
        const [dishesResponse, restaurantsResponse] = await Promise.all([
          api.get('/dishes/top/location', {
            params: {
              location: areaData.areaName,
              topNum: 6,
            },
          }),
          api.get('/restaurants/top/location', {
            params: {
              location: areaData.areaName,
              topNum: 6,
            },
          }),
        ]);

        setDishes(dishesResponse.data.data || []);
        setRestaurants(restaurantsResponse.data.data || []);
      } catch (err) {
        setError('Failed to fetch data');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!area) return <div>No area data found</div>;

  const topDishes = area.areaName
    ? `Top Dishes In ${area.areaName}`
    : 'Top Dishes';

  const topRestaurants = area.areaName
    ? `Top Restaurants In ${area.areaName}`
    : 'Top Restaurants';

  return (
    <div className="w-full flex flex-col items-center flex-grow px-4 py-10 font-poppins">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl w-full mb-6">
        <nav className="text-sm text-gray-600 mb-4 flex flex-row">
          <Link to="/" className="hover:underline text-purple-600">
            Home
          </Link>{' '}
          /
          <p className="hover:underline text-purple-600">
            {' '}
            &nbsp;{area.areaName}
          </p>
        </nav>
      </div>

      {/* Image Section */}
      <div className="max-w-7xl w-full mb-8">
        <ImageWrapper
          src={area.image}
          alt={area.areaName}
          className="w-full h-[496px] object-cover rounded-lg"
        />
      </div>

      {/* Description Section */}
      <div className="max-w-7xl w-full mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {area.areaName}
        </h1>
        <p className="text-lg leading-relaxed text-gray-600">{area.content}</p>
      </div>

      {/* Top Dishes Section */}
      <div className="max-w-7xl w-full mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          {topDishes}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.length > 0 ? (
            dishes.map((dish) => <DishCard key={dish.id} card={dish} />)
          ) : (
            <p>No dishes found in this area</p>
          )}
        </div>
      </div>

      {/* Top Restaurants Section */}
      <div className="max-w-7xl w-full mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          {topRestaurants}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.length > 0 ? (
            restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} card={restaurant} />
            ))
          ) : (
            <p>No restaurants found in this area</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeoPage;
