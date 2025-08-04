/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from '@/config/api';

/**
 * Updates a dish review.
 * @param formData - The FormData object containing the review data.
 * @returns The response data from the API.
 */
export const updateDishReview = async (formData: FormData): Promise<any> => {
  try {
    const response = await api.post('/posts/update', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error updating dish review:', error);
    throw error;
  }
};

export const getPost = async (id: string): Promise<Post> => {
  try {
    const response = await api.get(`/posts/${id}/`);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error('Failed to fetch posts.');
    }
  } catch (error: any) {
    throw new Error(error.message || 'An error occurred while fetching posts.');
  }
};

export const getRestaurant = async (id: string): Promise<Restaurant> => {
  try {
    const response = await api.get(`/restaurants/${id}`);
    if (response.data.code === 200) {
      console.log('success' + { id });
      return response.data.data;
    } else {
      throw new Error('Failed to fetch restaurant info.');
    }
  } catch (error: any) {
    throw new Error(
      error.message || 'An error occurred while fetching restaurant info.'
    );
  }
};

export const getDish = async (id: string): Promise<Dish> => {
  try {
    const response = await api.get(`/dishes/${id}/`);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error('Failed to fetch dish info.');
    }
  } catch (error: any) {
    throw new Error(
      error.message || 'An error occurred while fetching dish info.'
    );
  }
};

export const getRestaurantDishes = async (id: string): Promise<Dish[]> => {
  try {
    const response = await api.get(`/dishes/restaurant/${id}/`);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error('Failed to fetch dishes info.');
    }
  } catch (error: any) {
    throw new Error(
      error.message || 'An error occurred while fetching dish info.'
    );
  }
};

export const getuserPosts = async (userID: string): Promise<Post[]> => {
  try {
    const response = await api.get(`/posts/getPostsByUserId/${userID}`);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error('Faile to retrieve users posts');
    }
  } catch (error: any) {
    throw new Error(
      error.message || 'An error occured when retrieving users posts'
    );
  }
};
