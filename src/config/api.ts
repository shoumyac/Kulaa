import { toastNotification } from '@/lib/utils';
import axios from 'axios';

// export const BASE_URL = 'http://20.92.164.215:8080';
//export const BASE_URL = 'http://localhost:8080';
export const BASE_URL = 'https://backend.kulaa.co.uk';
//const BASE_URL = "https://127.0.0.1:8080";

export const api = axios.create({
  baseURL: BASE_URL,
});

let hasShownSessionExpired = false;

// Request interceptor to selectively add Authorization header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // Retrieve token from localStorage

    // Check if the request URL matches the routes that require token authentication
    const protectedRoutes = [
      '/posts/save',
      '/posts/deletePost',
      '/restaurants/save',
      '/dishes/save',
      '/restaurants/names',
      '/dishes/names',
      '/users/',
      '/profiles/',
      '/files/',
      '/bookmarker/',
      '/posts/',
      '/comments/',
      '/follower/getFollower',
      '/follower/getFollowing',
    ];

    if (token && protectedRoutes.some((route) => config.url?.includes(route))) {
      config.headers.Authorization = `Bearer ${token}`; // Add Authorization header
    }

    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);

    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        if (!hasShownSessionExpired) {
          hasShownSessionExpired = true;
          toastNotification(error.response.data.message, 'error');
          // Use window.location for navigation in Next.js
          if (typeof window !== 'undefined') {
            window.location.href = '/sign-in-users';
          }
        }
        return;
      }

      if (error.response.status === 404) {
        throw new Error('Resource not found');
      } else if (error.response.status === 500) {
        throw new Error('Internal server error');
      }
    }

    return Promise.reject(error);
  }
);
