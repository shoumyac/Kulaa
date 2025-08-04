'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal,
  Settings,
  Camera,
  Edit3
} from 'lucide-react';

// Mock user data
const mockUser = {
  id: '1',
  username: 'foodie_jane',
  name: 'Jane Smith',
  avatar: '/avatars/Jaz.jpg',
  coverImage: '/burger.jpeg',
  bio: 'Food enthusiast and restaurant reviewer. Love exploring new cuisines and sharing my culinary adventures! 🍽️✨',
  location: 'London, UK',
  joinedDate: 'March 2023',
  followers: 1234,
  following: 567,
  posts: 89,
  rating: 4.8,
  isFollowing: false,
  isOwnProfile: false
};

// Mock user posts
const mockUserPosts = [
  {
    id: '1',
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
    content: 'Made this homemade pizza today! The secret is in the dough fermentation. What do you think? 🍕',
    images: ['/chips.jpeg'],
    likes: 45,
    comments: 12,
    shares: 7,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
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

function UserPost({ post }: { post: any }) {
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
            src={mockUser.avatar}
            alt={mockUser.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-contentPrimary">{mockUser.name}</h3>
            <p className="text-sm text-contentSecondary">@{mockUser.username}</p>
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

export default function UserProfilePage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(mockUser.isFollowing);

  const user = mockUser; // In real app, fetch by params.username
  const posts = mockUserPosts;

  const tabs = [
    { id: 'posts', label: 'Posts', count: posts.length },
    { id: 'reviews', label: 'Reviews', count: 23 },
    { id: 'photos', label: 'Photos', count: 45 },
    { id: 'likes', label: 'Likes', count: 156 }
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Image */}
      <div className="relative h-64 bg-gradient-to-r from-purpleKulaa to-purple-600">
        <img
          src={user.coverImage}
          alt="Cover"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 flex items-end p-6">
          <div className="flex items-end space-x-6">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />
              {user.isOwnProfile && (
                <button className="absolute bottom-0 right-0 bg-purpleKulaa text-white p-2 rounded-full hover:bg-purple-600 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex-1 mb-4">
              <div className="flex items-center space-x-4 mb-2">
                <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                {user.isOwnProfile ? (
                  <Link href="/settings">
                    <Button variant="plain" className="bg-white text-purpleKulaa hover:bg-gray-100">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant={isFollowing ? 'plain' : 'default'}
                    onClick={handleFollow}
                    className={isFollowing ? 'bg-white text-purpleKulaa hover:bg-gray-100' : 'bg-white text-purpleKulaa hover:bg-gray-100'}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Button>
                )}
              </div>
              <p className="text-white opacity-90 mb-2">@{user.username}</p>
              <div className="flex items-center space-x-4 text-white opacity-90 text-sm">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {user.location}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Joined {user.joinedDate}
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  {user.rating} rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* User Info */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <p className="text-contentPrimary mb-4">{user.bio}</p>
            <div className="flex items-center justify-between">
              <div className="flex space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-contentPrimary">{user.posts}</div>
                  <div className="text-sm text-contentSecondary">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-contentPrimary">{user.followers}</div>
                  <div className="text-sm text-contentSecondary">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-contentPrimary">{user.following}</div>
                  <div className="text-sm text-contentSecondary">Following</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-lg mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-purpleKulaa text-purpleKulaa'
                        : 'border-transparent text-contentSecondary hover:text-contentPrimary'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'posts' && (
                <div className="space-y-6">
                  {posts.map((post) => (
                    <UserPost key={post.id} post={post} />
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="text-center py-8">
                  <p className="text-contentSecondary">Reviews will be displayed here</p>
                </div>
              )}

              {activeTab === 'photos' && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {posts.map((post) => 
                    post.images?.map((image: string, index: number) => (
                      <img
                        key={`${post.id}-${index}`}
                        src={image}
                        alt="User photo"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))
                  )}
                </div>
              )}

              {activeTab === 'likes' && (
                <div className="text-center py-8">
                  <p className="text-contentSecondary">Liked posts will be displayed here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 