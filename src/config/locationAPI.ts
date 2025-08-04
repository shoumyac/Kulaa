import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface LocationStatistics {
  residents: number;
  restaurants: number;
  avgRating: number;
}

export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  cuisine: string;
  priceRange: string;
  location: string;
  image: string;
  featured: boolean;
  description?: string;
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: string;
}

export interface Dish {
  id: number;
  name: string;
  rating: number;
  cuisine: string;
  priceRange: string;
  restaurant: string;
  price: string;
  image: string;
  badge?: string;
  description?: string;
  ingredients?: string[];
  allergens?: string[];
}

export interface CommunityReview {
  id: number;
  user: {
    name: string;
    avatar: string;
    avgRating?: number;
    postCount?: number;
  };
  timeAgo?: string;
  date?: string;
  rating?: number;
  restaurant?: {
    name: string;
    rating: number;
    location: string;
    image: string;
  };
  review: string;
  engagement?: {
    likes: number;
    comments: number;
    saves: number;
    shares: number;
  };
  images?: string[];
}

export interface NearbyArea {
  name: string;
  distance: string;
  image: string;
  restaurantCount?: number;
  avgRating?: number;
}

export interface LocationData {
  country: string;
  city: string;
  suburb: string;
  statistics: LocationStatistics;
  topRestaurants: Restaurant[];
  topDishes: Dish[];
  communityReviews: CommunityReview[];
  nearbyAreas: NearbyArea[];
  faqs: string[];
  description: string;
}

class LocationAPI {
  // Get location data by country, city, and suburb
  async getLocationData(country: string, city: string, suburb: string): Promise<LocationData> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location data:', error);
      throw error;
    }
  }

  // Get top restaurants by location hierarchy
  async getTopRestaurants(country: string, city: string, suburb: string, limit: number = 10): Promise<Restaurant[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/restaurants`, {
        params: { limit, sort: 'rating', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching top restaurants:', error);
      throw error;
    }
  }

  // Get top dishes by location hierarchy
  async getTopDishes(country: string, city: string, suburb: string, limit: number = 10): Promise<Dish[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/dishes`, {
        params: { limit, sort: 'rating', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching top dishes:', error);
      throw error;
    }
  }

  // Get community reviews by location hierarchy
  async getCommunityReviews(country: string, city: string, suburb: string, limit: number = 20): Promise<CommunityReview[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/reviews`, {
        params: { limit, sort: 'created_at', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching community reviews:', error);
      throw error;
    }
  }

  // Get nearby areas by location hierarchy
  async getNearbyAreas(country: string, city: string, suburb: string, radius: number = 10): Promise<NearbyArea[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/nearby`, {
        params: { radius }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching nearby areas:', error);
      throw error;
    }
  }

  // Get location statistics by location hierarchy
  async getLocationStatistics(country: string, city: string, suburb: string): Promise<LocationStatistics> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/statistics`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location statistics:', error);
      throw error;
    }
  }

  // Search restaurants by location hierarchy and criteria
  async searchRestaurants(country: string, city: string, suburb: string, criteria: {
    cuisine?: string;
    priceRange?: string;
    rating?: number;
    sortBy?: 'rating' | 'distance' | 'price';
    order?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
  }): Promise<{ restaurants: Restaurant[]; total: number }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/search`, {
        params: criteria
      });
      return response.data;
    } catch (error) {
      console.error('Error searching restaurants:', error);
      throw error;
    }
  }

  // Get restaurants by cuisine in a specific location
  async getRestaurantsByCuisine(country: string, city: string, suburb: string, cuisine: string): Promise<Restaurant[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/cuisines/${cuisine}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching restaurants by cuisine:', error);
      throw error;
    }
  }

  // Get highest rated restaurants by cuisine in a location
  async getHighestRatedByCuisine(country: string, city: string, suburb: string): Promise<{ cuisine: string; restaurants: Restaurant[] }[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/highest-rated`);
      return response.data;
    } catch (error) {
      console.error('Error fetching highest rated restaurants:', error);
      throw error;
    }
  }

  // Get location FAQs by location hierarchy
  async getLocationFAQs(country: string, city: string, suburb: string): Promise<string[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/faqs`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location FAQs:', error);
      throw error;
    }
  }

  // Get location description by location hierarchy
  async getLocationDescription(country: string, city: string, suburb: string): Promise<string> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(country)}/${encodeURIComponent(city)}/${encodeURIComponent(suburb)}/description`);
      return response.data.description;
    } catch (error) {
      console.error('Error fetching location description:', error);
      throw error;
    }
  }

  // Legacy methods for backward compatibility (single city parameter)
  async getLocationDataByCity(city: string): Promise<LocationData> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location data:', error);
      throw error;
    }
  }

  async getTopRestaurantsByCity(city: string, limit: number = 10): Promise<Restaurant[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/restaurants`, {
        params: { limit, sort: 'rating', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching top restaurants:', error);
      throw error;
    }
  }

  async getTopDishesByCity(city: string, limit: number = 10): Promise<Dish[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/dishes`, {
        params: { limit, sort: 'rating', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching top dishes:', error);
      throw error;
    }
  }

  async getCommunityReviewsByCity(city: string, limit: number = 20): Promise<CommunityReview[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/reviews`, {
        params: { limit, sort: 'created_at', order: 'desc' }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching community reviews:', error);
      throw error;
    }
  }

  async getNearbyAreasByCity(city: string, radius: number = 10): Promise<NearbyArea[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/nearby`, {
        params: { radius }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching nearby areas:', error);
      throw error;
    }
  }

  async getLocationStatisticsByCity(city: string): Promise<LocationStatistics> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/statistics`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location statistics:', error);
      throw error;
    }
  }

  async searchRestaurantsByCity(city: string, criteria: {
    cuisine?: string;
    priceRange?: string;
    rating?: number;
    sortBy?: 'rating' | 'distance' | 'price';
    order?: 'asc' | 'desc';
    limit?: number;
    offset?: number;
  }): Promise<{ restaurants: Restaurant[]; total: number }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/search`, {
        params: criteria
      });
      return response.data;
    } catch (error) {
      console.error('Error searching restaurants:', error);
      throw error;
    }
  }

  async getRestaurantsByCuisineByCity(city: string, cuisine: string): Promise<Restaurant[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/cuisines/${cuisine}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching restaurants by cuisine:', error);
      throw error;
    }
  }

  async getHighestRatedByCuisineByCity(city: string): Promise<{ cuisine: string; restaurants: Restaurant[] }[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/highest-rated`);
      return response.data;
    } catch (error) {
      console.error('Error fetching highest rated restaurants:', error);
      throw error;
    }
  }

  async getLocationFAQsByCity(city: string): Promise<string[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/faqs`);
      return response.data;
    } catch (error) {
      console.error('Error fetching location FAQs:', error);
      throw error;
    }
  }

  async getLocationDescriptionByCity(city: string): Promise<string> {
    try {
      const response = await axios.get(`${API_BASE_URL}/locations/${encodeURIComponent(city)}/description`);
      return response.data.description;
    } catch (error) {
      console.error('Error fetching location description:', error);
      throw error;
    }
  }
}

export const locationAPI = new LocationAPI();
export default locationAPI; 