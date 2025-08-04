'use client';

import { useRouter } from 'next/navigation';
import SocialPost from '@/components/SocialHome/SocialPost';
import SocialPostShimmer from './SocialPostShimmer';

// Mock data for posts
const mockPosts = [
  {
    id: '1',
    user: {
      id: '1',
      username: 'zacfarrington+1',
      profileImage: '/avatars/Jaz.jpg',
      posts: 1,
      avgRating: 4.5
    },
    content: {
      text: 'Great restaurant that\'s well worth a visit!',
      images: ['/burger.jpeg'],
      restaurant: {
        name: 'Smoking Goat Shoreditch',
        address: '64 Shoreditch High St, London, E1 6JJ',
        rating: 4.6,
        dishName: 'Dish Name'
      }
    },
    engagement: {
      likes: 0,
      comments: 0,
      bookmarks: 0,
      shares: 10
    },
    createdAt: '13 days ago'
  },
  {
    id: '2',
    user: {
      id: '2',
      username: 'foodie_jane',
      profileImage: '/avatars/Alex.jpg',
      posts: 15,
      avgRating: 4.8
    },
    content: {
      text: 'Amazing sushi experience! Fresh and delicious.',
      images: ['/salad.jpeg'],
      restaurant: {
        name: 'Sakura Sushi',
        address: '123 Camden High St, London, NW1 7JN',
        rating: 4.9,
        dishName: 'Premium Sushi Platter'
      }
    },
    engagement: {
      likes: 24,
      comments: 8,
      bookmarks: 12,
      shares: 5
    },
    createdAt: '2 days ago'
  },
  {
    id: '3',
    user: {
      id: '3',
      username: 'london_eats',
      profileImage: '/avatars/Joshua.jpg',
      posts: 42,
      avgRating: 4.3
    },
    content: {
      text: 'Best pizza in London! Authentic Italian taste.',
      images: ['/chips.jpeg'],
      restaurant: {
        name: 'Bella Italia',
        address: '456 Soho Square, London, W1D 3QB',
        rating: 4.7,
        dishName: 'Margherita Pizza'
      }
    },
    engagement: {
      likes: 56,
      comments: 15,
      bookmarks: 23,
      shares: 8
    },
    createdAt: '1 day ago'
  }
];

const SocialPostList = () => {
  const router = useRouter();
  const isLoading = false; // Set to true to show shimmer

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <SocialPostShimmer key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {mockPosts.map((post) => (
        <SocialPost
          key={post.id}
          post={post}
          onPress={() => router.push(`/social-post-detail/${post.id}`)}
        />
      ))}
    </div>
  );
};

export default SocialPostList;
