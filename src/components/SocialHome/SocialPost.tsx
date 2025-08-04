'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, Star, MoreHorizontal } from 'lucide-react';
import accountIcon from '@/assets/account.png';

interface Post {
  id: string;
  user: {
    id: string;
    username: string;
    profileImage: string;
    posts: number;
    avgRating: number;
  };
  content: {
    text: string;
    images: string[];
    restaurant: {
      name: string;
      address: string;
      rating: number;
      dishName: string;
    };
  };
  engagement: {
    likes: number;
    comments: number;
    bookmarks: number;
    shares: number;
  };
  createdAt: string;
}

interface ISocialPostProps {
  post: Post;
  onPress?: () => void;
}

export default function SocialPost({ post, onPress }: ISocialPostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.engagement.likes);
  const [bookmarksCount, setBookmarksCount] = useState(post.engagement.bookmarks);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    if (isBookmarked) {
      setBookmarksCount(bookmarksCount - 1);
    } else {
      setBookmarksCount(bookmarksCount + 1);
    }
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      {/* User Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.user.profileImage || '/avatars/default-avatar.png'}
            alt={post.user.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{post.user.username}</h3>
            <p className="text-sm text-gray-500">
              {post.createdAt} • Posts {post.user.posts} | Avg Rating {post.user.avgRating}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm hover:bg-purple-700 transition-colors">
            Follow
          </button>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Main Content Image */}
      <div className="relative mb-4">
        <img
          src={post.content.images[0]}
          alt="Restaurant"
          className="w-full h-64 object-cover rounded-lg"
        />
        {/* Rating Overlay */}
        <div className="absolute bottom-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-lg flex items-center space-x-1">
          <Star size={16} fill="currentColor" />
          <span className="text-sm font-semibold">{post.content.restaurant.rating}</span>
        </div>
        <div className="absolute bottom-2 right-2 top-12 text-center">
          <p className="text-xs font-medium">{post.content.restaurant.dishName}</p>
        </div>
      </div>

      {/* Engagement Icons */}
      <div className="flex items-center space-x-6 mb-4">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-1 ${
            isLiked ? 'text-red-500' : 'text-gray-400'
          } hover:text-red-500 transition-colors`}
        >
          <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          <span className="text-sm">{likesCount}</span>
        </button>
        <button className="flex items-center space-x-1 text-gray-400 hover:text-gray-600 transition-colors">
          <MessageCircle size={20} />
          <span className="text-sm">{post.engagement.comments}</span>
        </button>
        <button
          onClick={handleBookmark}
          className={`flex items-center space-x-1 ${
            isBookmarked ? 'text-purple-500' : 'text-gray-400'
          } hover:text-purple-500 transition-colors`}
        >
          <Bookmark size={20} fill={isBookmarked ? 'currentColor' : 'none'} />
          <span className="text-sm">{bookmarksCount}</span>
        </button>
        <button className="flex items-center space-x-1 text-gray-400 hover:text-gray-600 transition-colors">
          <Share2 size={20} />
          <span className="text-sm">{post.engagement.shares}</span>
        </button>
      </div>

      {/* Restaurant Details */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <h4 className="font-semibold text-gray-900">{post.content.restaurant.name}</h4>
          <div className="flex items-center space-x-1">
            <Star size={16} className="text-yellow-400" fill="currentColor" />
            <span className="text-sm font-medium">{post.content.restaurant.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600">{post.content.restaurant.address}</p>
      </div>

      {/* Review Text */}
      <p className="text-gray-800 mb-4">{post.content.text}</p>

      {/* Book Button */}
      <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
        Book
      </button>

      {/* Placeholder Content */}
      <div className="mt-4 space-y-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-4 bg-gray-200 rounded animate-pulse"
            style={{ width: `${40 + (index * 20)}%` }}
          />
        ))}
      </div>
    </div>
  );
}
