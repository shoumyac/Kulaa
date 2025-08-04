type CuisineCategory = {
  id: number;
  imageURL: string;
  tagName: string;
};

type Dish = {
  location: {
    area: string;
    region: string;
  };
  about: string;
  id: string;
  dishName: string;
  restaurantId: string;
  restaurantName: string;
  restaurantLogo: string;
  restaurantAddress: string;
  description: string;
  price: number;
  createdAt: string;
  updatedAt: string;
  rating: number;
  reviewCount: number;
  images: string[];
  tags: string[];
  currency: string;
};

type Restaurant = {
  dishName: string;
  restaurantName: string;
  id: string;
  name: string;
  address: string;
  logo: string;
  email: string;
  phone: string;
  openingHours: string[];
  location: {
    area: string;
    region: string;
  };
  images: string[];
  tags: string[];
  rating: number;
  bookingLinks: string;
  description: string;
};

type Offer = {
  imageUrl: string | undefined;
  title: string | undefined;
  id: string;
  restaurantId: string;
  restaurantName: string;
  location: {
    area: string;
    region: string;
  };
  offerName: string;
  currency: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  termsAndConditions: string;
  available: boolean;
  booking: string;
  rating: number;
  tags: string[];
  image: string;
};

type ItemsType = {
  id: string;
  areaName: string;
  link?: string;
};

type Post = {
  id: string;
  authId: string;
  title: string;
  dishId: string;
  restaurantId: string | null;
  tags: string[];
  content: string;
  createdAt: string;
  updatedAt: string;
  images: string[] | null;
  negativeReview: string | null;
  positiveReview: string | null;
  videoURL: string | null;
  rating: number;
  beLikedBy: string[] | null;
};
