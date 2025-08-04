import { api } from '@/config/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export interface IPreferenceResponse {
  code: number;
  message: string;
  data: Record<string, number>;
}

export interface ICuisinesPreferenceData {
  userId: string;
  cuisineName: string;
  preferenceValue: number;
}

export interface IPersonalPreferenceResponse {
  code: number;
  message: string;
  data: IFoodProfileData;
}

interface IDietaryPreferences {
  Vegetarian: boolean;
  Vegan: boolean;
  Halal: boolean;
  Kosher: boolean;
  'Gluten-Free': boolean;
  'Dairy-Free': boolean;
  'Nut-Free': boolean;
}

interface IFoodAllergies {
  Peanuts: boolean;
  'Tree Nuts': boolean;
  Milk: boolean;
  Eggs: boolean;
  Wheat: boolean;
  Soy: boolean;
  Fish: boolean;
  Shellfish: boolean;
}

interface IFoodProfileData {
  favouriteCuisine: string[];
  favouriteDish: string[];
  likedIngredients: string[];
  dislikedIngredients: string[];
  tryNewFoodFrequency: string;
  eatHealthyFoodLikelihood: string;
  dineOutFrequency: string;
  takeoutFrequency: string;
  dietaryPreferences: IDietaryPreferences;
  foodAllergies: IFoodAllergies;
}

interface IFoodProfileDataUpdate extends Partial<IFoodProfileData> {
  userId: string;
}

export const useGetCuisinesPreference = () => {
  const userId = localStorage.getItem('userId');
  return useQuery<Record<string, number>>({
    queryKey: ['profile', userId, 'cuisines'],
    queryFn: async () => {
      const response = await api.get<IPreferenceResponse>(
        `/profiles/getCuisinesPreference/${userId}`
      );
      return response.data.data;
    },
    enabled: !!userId,
  });
};

export const useUpdateCuisinesPreference = () => {
  const queryClient = useQueryClient();
  return useMutation<IPreferenceResponse, Error, ICuisinesPreferenceData>({
    mutationFn: async (data: ICuisinesPreferenceData) => {
      const response = await api.post<IPreferenceResponse>(
        `/profiles/updateCuisinesPreference`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['profile', localStorage.getItem('userId'), 'cuisines'],
      });
      queryClient.invalidateQueries({
        queryKey: ['profile', localStorage.getItem('userId')],
      });
    },
  });
};

export interface IDishesPreferenceData {
  userId: string;
  dishName: string;
  preferenceValue: number;
}

export const useGetDishesPreference = () => {
  const userId = localStorage.getItem('userId');
  return useQuery<Record<string, number>>({
    queryKey: ['profile', userId, 'dishes'],
    queryFn: async () => {
      const response = await api.get<IPreferenceResponse>(
        `/profiles/getDishesPreference/${userId}`
      );
      return response.data.data;
    },
    enabled: !!userId,
  });
};

export const useUpdateDishesPreference = () => {
  const queryClient = useQueryClient();
  return useMutation<IPreferenceResponse, Error, IDishesPreferenceData>({
    mutationFn: async (data: IDishesPreferenceData) => {
      const response = await api.post<IPreferenceResponse>(
        `/profiles/updateDishesPreference`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['profile', localStorage.getItem('userId'), 'dishes'],
      });
      queryClient.invalidateQueries({
        queryKey: ['profile', localStorage.getItem('userId')],
      });
    },
  });
};

export const useUpdatePersonalPreference = () => {
  const queryClient = useQueryClient();
  return useMutation<IPreferenceResponse, Error, IFoodProfileDataUpdate>({
    mutationFn: async (data: IFoodProfileDataUpdate) => {
      const response = await api.post<IPreferenceResponse>(
        `/profiles/updatePersonalPreference`,
        data
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['profile', localStorage.getItem('userId')],
      });
    },
  });
};

export const useGetPersonalPreference = () => {
  const userId = localStorage.getItem('userId');
  return useQuery<IFoodProfileData>({
    queryKey: ['profile', userId, 'personal'],
    queryFn: async () => {
      const response = await api.get<IPersonalPreferenceResponse>(
        `/profiles/getPersonalPreference/${userId}`
      );
      return response.data.data;
    },
    enabled: !!userId,
  });
};
