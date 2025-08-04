/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from '@/config/api';

export const fetchPosts = async (
  page: number,
  pageSize: number
): Promise<Post[]> => {
  try {
    const response = await api.get(`/posts/feed/${page}?pageSize=${pageSize}`);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error('Failed to fetch posts.');
    }
  } catch (error: any) {
    throw new Error(error.message || 'An error occurred while fetching posts.');
  }
};

export const filterPostsByRating = async (
  keyword: string,
  minRating: number,
  maxRating: number,
  page: number,
  pageSize: number
): Promise<Post[]> => {
  try {
    const response = await api.get(`/posts/search/${page}`, {
      params: {
        keyword,
        minRating,
        maxRating,
        pageSize,
      },
    });

    console.log(`/posts/search/${page}`, {
      keyword,
      minRating,
      maxRating,
      pageSize,
    });
    console.log('Response Data:', response.data);

    if (response.data.code === 200) {
      return response.data.data.data;
    } else {
      throw new Error('No posts available.');
    }
  } catch (error: any) {
    throw new Error(error.message || 'An error occurred while fetching posts.');
  }
};
