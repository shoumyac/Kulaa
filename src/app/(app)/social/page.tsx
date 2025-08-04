'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Heart, MessageCircle, Share2, MoreHorizontal, User, Settings } from 'lucide-react';

// Mock data for demonstration
const mockPosts = [
  {
    id: '1',
    user: {
      id: '1',
      username: 'foodie_jane',
      avatar: '/avatars/Jaz.jpg',
      name: 'Jane Smith'
    },
    content: 'Just discovered this amazing Italian restaurant! The pasta was absolutely divine. Highly recommend the truffle pasta! 🍝✨',
    images: ['/burger.jpeg'],
    likes: 24,
    comments: 8,
    shares: 3,
    timestamp: '2 hours ago',
    restaurant: {
      name: 'Bella Italia',
      location: 'London, Soho'
    }
  },
  {
    id: '2',
    user: {
      id: '2',
      username: 'chef_mike',
      avatar: '/avatars/Alex.jpg',
      name: 'Mike Johnson'
    },
    content: 'Made this homemade pizza today! The secret is in the dough fermentation. What do you think? 🍕',
    images: ['/chips.jpeg'],
    likes: 45,
    comments: 12,
    shares: 7,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    user: {
      id: '3',
      username: 'sushi_lover',
      avatar: '/avatars/Joshua.jpg',
      name: 'Sarah Chen'
    },
    content: 'Best sushi in London! Fresh, authentic, and the presentation is just perfect. 🍣',
    images: ['/salad.jpeg'],
    likes: 67,
    comments: 15,
    shares: 9,
    timestamp: '1 day ago',
    restaurant: {
      name: 'Sakura Sushi',
      location: 'London, Mayfair'
    }
  }
];

function SocialPost({ post }: { post: any }) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-contentPrimary">{post.user.name}</h3>
            <p className="text-sm text-contentSecondary">@{post.user.username}</p>
            {post.restaurant && (
              <p className="text-xs text-purpleKulaa">📍 {post.restaurant.name}</p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-contentSecondary">{post.timestamp}</span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreHorizontal className="w-4 h-4 text-contentSecondary" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-contentPrimary mb-4">{post.content}</p>

      {/* Post Image */}
      {post.images && post.images.length > 0 && (
        <div className="mb-4">
          <img
            src={post.images[0]}
            alt="Post content"
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 ${
              liked ? 'text-red-500' : 'text-contentSecondary'
            } hover:text-red-500 transition-colors`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span className="text-sm">{likesCount}</span>
          </button>
          <button className="flex items-center space-x-2 text-contentSecondary hover:text-purpleKulaa transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{post.comments}</span>
          </button>
          <button className="flex items-center space-x-2 text-contentSecondary hover:text-purpleKulaa transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm">{post.shares}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SocialHomePage() {
  const [newPost, setNewPost] = useState('');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Create Post Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start space-x-3">
            <img
              src="/avatars/Jaz.jpg"
              alt="Your avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your food experience..."
                className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purpleKulaa"
                rows={3}
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex space-x-2">
                  <Button variant="plain" className="text-sm">
                    📷 Photo
                  </Button>
                  <Button variant="plain" className="text-sm">
                    🏪 Restaurant
                  </Button>
                </div>
                <Button
                  variant="default"
                  disabled={!newPost.trim()}
                  className="text-sm"
                >
                  Post
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {mockPosts.map((post) => (
            <SocialPost key={post.id} post={post} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="plain" className="text-purpleKulaa">
            Load More Posts
          </Button>
        </div>
      </div>
    </div>
  );
} 