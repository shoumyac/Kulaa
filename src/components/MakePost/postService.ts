/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from '@/config/api';
/**
 * Post a review without dish review.
 * @param formData - The FormData object containing the review data.
 * @returns The response data from the API.
 */
export const postReviewWithoutDish = async (
  formData: FormData
): Promise<any> => {
  try {
    const response = await api.post('/posts/save', formData, {
      headers: {
        'Content-Type': 'multipart/form-data', // Ensure the data type is form-data
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error posting review:', error);
    throw error; // Re-throw the error for the calling function to handle
  }
};

/**
 * Post a dish review.
 * @param formData - The FormData object containing the review data.
 * @returns The response data from the API.
 */
export const postDishReview = async (formData: FormData): Promise<any> => {
  try {
    const response = await api.post('/posts/save', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error posting dish review:', error);
    throw error;
  }
};

/**
 * Delete a dish review.
 * @param id - The post ID.
 * @returns The response data from the API.
 */
export const deleteDishReview = async (id: string): Promise<any> => {
  try {
    const response = await api.delete('/posts/deletePost/' + id, {});
    if (response.status === 200) {
      window.location.reload();
    } else {
      alert('Failed to delete review.');
    }
  } catch (error) {
    console.error('Error deleting review:', error);
    throw error;
  }
};

/**
 * Report a post
 * @param postId - The post ID.
 * @param userId - The users ID.
 * @returns The response data from the API.
 */
export const reportPost = async (
  postId: string,
  userId: string
): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append('postId', postId);
    formData.append('userId', userId);
    const response = await api.postForm('/posts/report', formData);
    return response.data;
  } catch (error) {
    console.error('Error reporting review:', error);
    alert('Unable to report review. Please try again');
    throw error;
  }
};

// /**
//  * Search for a restaurant by keyword.
//  * @param keyword - The restaurant keyword.
//  * @returns A promise resolving to the restaurant details.
//  */
// export const searchRestaurant = async (keyword: string): Promise<any> => {
//   try {
//     const response = await api.get(
//       `/restaurants/searchTop?keyword=${encodeURIComponent(
//         keyword
//       )}&location=&tagName=`
//     );
//     if (response.data.code === 200 && response.data.data.length > 0) {
//       return response.data.data[0]; // Return the first matching restaurant
//     } else {
//       throw new Error("No matching restaurant found.");
//     }
//   } catch (error) {
//     console.error("Error searching for restaurant:", error);
//     throw error; // Re-throw the error for the calling function to handle
//   }
// };

// /**
//  * Search for a dish of the restaurant by keyword.
//  * @param keyword - The dish keyword.
//  * @returns A promise resolving to the dish details.
//  */
// export const searchDish = async (keyword: string): Promise<any> => {
//   try {
//     const response = await api.get(
//       `/dishes/searchByKeyword?name=${encodeURIComponent(keyword)}`
//     );
//     if (response.data.code === 200 && response.data.data.length > 0) {
//       return response.data.data[0]; // Return the first matching dish
//     } else {
//       throw new Error("No matching dish found.");
//     }
//   } catch (error) {
//     console.error("Error searching for dish:", error);
//     throw error;
//   }
// };

/**
 * Get all restaurant names and IDs.
 * @returns A promise resolving to an array of objects containing `id` and `name`.
 */
export const getRestaurantData = async (): Promise<
  { id: string; name: string }[]
> => {
  try {
    const response = await api.get('/restaurants/names');
    if (response.data.code === 200) {
      return response.data.data.map(
        (restaurant: { id: string; name: string }) => ({
          id: restaurant.id,
          name: restaurant.name,
        })
      );
    } else {
      throw new Error('Failed to fetch restaurant names.');
    }
  } catch (error) {
    console.error('Error fetching restaurant names:', error);
    throw error;
  }
};

/**
 * Get all dish names and IDs.
 * @returns A promise resolving to an array of dish names and IDs.
 */
export const getDishData = async (): Promise<
  { id: string; name: string }[]
> => {
  try {
    const response = await api.get('/dishes/names');
    if (response.data.code === 200) {
      return response.data.data.map((dish: { id: string; name: string }) => ({
        id: dish.id,
        name: dish.name,
      }));
    } else {
      throw new Error('Failed to fetch dish names.');
    }
  } catch (error) {
    console.error('Error fetching dish names:', error);
    throw error;
  }
};

/**
 * Get dishes by restaurant ID.
 * @param restaurantId - The ID of the restaurant.
 * @returns A promise resolving to an array of objects containing `id` and `dishName`.
 */
export const getDishesByRestaurant = async (
  restaurantId: string
): Promise<{ id: string; name: string }[]> => {
  try {
    const response = await api.get(`/dishes/namesInRestaurant/${restaurantId}`);
    if (response.data.code === 200) {
      // Return an array of objects with `id` and `name`
      return response.data.data.map((dish: { id: string; name: string }) => ({
        id: dish.id,
        name: dish.name,
      }));
    } else {
      throw new Error('Failed to fetch dishes for the restaurant.');
    }
  } catch (error) {
    console.error('Error fetching dishes by restaurant:', error);
    throw error;
  }
};

/**
 * Save a new restaurant to the database.
 * @param restaurantData - The restaurant data to be saved.
 * @returns A promise resolving to the saved restaurant data.
 */
export const saveRestaurant = async (restaurantData: any) => {
  try {
    const response = await api.post('/restaurants/save', restaurantData);
    if (response.data.code == 200) {
      return response.data;
    } else {
      throw new Error(
        response.data.message || 'Failed to save the restaurant.'
      );
    }
  } catch (error) {
    console.error('Error saving restaurant:', error);
    throw error;
  }
};

/**
 * Fetch a limited number of tags from the database.
 * @param limit - The maximum number of tags to fetch. Defaults to 193.
 * @returns A promise resolving to an array of tag names.
 */
export const fetchTags = async (limit: number = 193) => {
  try {
    const response = await api.get(`/tags/getLimitedTags?limit=${limit}`);
    if (response.data.code == 200) {
      return response.data.data.map((tag: { tagName: string }) => tag.tagName);
    } else {
      throw new Error(response.data.message || 'Failed to fetch tags.');
    }
  } catch (error) {
    console.error('Error fetching tags:', error);
    throw error;
  }
};

/**
 * Save a new dish to the database.
 * @param dishData - The dish data to be saved.
 * @returns A promise resolving to the saved dish data.
 */
export const saveDish = async (dishData: any) => {
  try {
    const response = await api.post('/dishes/save', dishData);
    if (response.data.code == 200) {
      return response.data;
    } else {
      throw new Error(response.data.message || 'Failed to save the dish.');
    }
  } catch (error) {
    console.error('Error saving dish:', error);
    throw error;
  }
};
