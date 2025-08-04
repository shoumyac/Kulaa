import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../config/api';

interface IRestaurantByPostIdResponse {
  code: number;
  message: string;
  data: IRestaurantByPostId;
}

interface IRestaurantByPostId {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  description: string;
  openingHours: string[];
  location: {
    area: string;
    region: string;
  };
  logo: string | null;
  images: string[];
  tags: string[];
  rating: number;
  bookingLinks: string[];
  restaurant_review: string | null;
  zipCode: string;
  latitude: number | null;
  longitude: number | null;
  category: string;
  ownerId: string | null;
}

interface IRestaurantData {
  id: string;
  name: string;
}

interface IRestaurantNamesReponse {
  code: number;
  message: string;
  data: IRestaurantData[];
}

interface IDishesNamesReponse {
  code: number;
  message: string;
  data: IDishData[];
}

interface IDishData {
  id: string;
  name: string;
}

interface ICuisine {
  id: string;
  tagName: string;
  imageURL: string | null;
}

interface ICuisineResponse {
  code: number;
  message: string;
  data: ICuisine[];
}

interface ISaveRestaurantResponse {
  code: number;
  message: string;
}

export interface IAddRestaurantCTO {
  name: string;
  address: string;
  email: string;
  phone?: string;
  openingHours: string[];
  region: string;
  area: string;
  tags: string[];
}

export interface IAddDishCTO {
  dishName: string;
  price: string | null;
  tags: string[];
  restaurantId: string;
  created_at: string;
  updated_at: string;
}

export const useGetRestaurantsName = () => {
  return useQuery<IRestaurantData[]>({
    queryKey: ['restaurants'],
    queryFn: async () => {
      const response =
        await api.get<IRestaurantNamesReponse>('/restaurants/names');
      return response.data.data;
    },
  });
};

export const useGetDishesByRestaurant = (restaurantId: string | null) => {
  return useQuery<IDishData[]>({
    queryKey: ['dishes', restaurantId],
    queryFn: async () => {
      const response = await api.get<IDishesNamesReponse>(
        `/dishes/namesInRestaurant/${restaurantId}`
      );
      return response.data.data;
    },
    enabled: !!restaurantId,
  });
};

export const useGetCuisines = (limit: number = 193) => {
  return useQuery<ICuisine[]>({
    queryKey: ['cuisines'],
    queryFn: async () => {
      const response = await api.get<ICuisineResponse>(
        `tags/getLimitedTags?limit=${limit}`
      );
      return response.data.data;
    },
  });
};

export const useAddRestaurant = () => {
  const queryClient = useQueryClient();

  return useMutation<ISaveRestaurantResponse, Error, IAddRestaurantCTO>({
    mutationFn: async (restaurantData: IAddRestaurantCTO) => {
      const response = await api.post<ISaveRestaurantResponse>(
        '/restaurants/save',
        restaurantData
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch restaurants list
      queryClient.invalidateQueries({ queryKey: ['restaurants'] });
    },
  });
};

export const useAddDish = () => {
  const queryClient = useQueryClient();

  return useMutation<ISaveRestaurantResponse, Error, IAddDishCTO>({
    mutationFn: async (dishData: IAddDishCTO) => {
      const response = await api.post<ISaveRestaurantResponse>(
        '/dishes/save',
        dishData
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch restaurants list
      queryClient.invalidateQueries({ queryKey: ['dishes'] });
    },
  });
};

export const usePostReview = () => {
  return useMutation<ISaveRestaurantResponse, Error, FormData>({
    mutationFn: async (formData: FormData) => {
      const response = await api.post<ISaveRestaurantResponse>(
        '/posts/save',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
  });
};

export const useGetDishesByPost = (postId: string | null) => {
  // TODO: Add the type
  return useQuery({
    queryKey: ['dishes', postId],
    queryFn: async () => {
      // TODO: Add the type
      const response = await api.get(`/dishes/${postId}`);
      return response.data.data;
    },
    enabled: !!postId,
  });
};

export const useGetRestaurantsByPostId = (postId: string | null) => {
  return useQuery<IRestaurantByPostId>({
    queryKey: ['restaurants', postId],
    queryFn: async () => {
      const response = await api.get<IRestaurantByPostIdResponse>(
        `/restaurants/${postId}`
      );
      return response.data.data;
    },
    enabled: !!postId,
  });
};
