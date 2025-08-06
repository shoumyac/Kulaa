'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Star, MapPin, Phone, Clock, Heart, Share2, MessageCircle } from 'lucide-react';

// Mock restaurant data
const mockRestaurant = {
  id: '1',
  name: 'Burger Palace',
  cuisine: 'American',
  rating: 4.5,
  reviewCount: 128,
  location: '123 High Street, London, Islington',
  phone: '+44 20 1234 5678',
  hours: 'Open 11:00 AM - 10:00 PM',
  description: 'Serving the best gourmet burgers in London since 2010. Our burgers are made with 100% organic beef and fresh local ingredients.',
  images: ['/burger.jpeg', '/chips.jpeg', '/salad.jpeg'],
  menu: [
    {
      category: 'Burgers',
      items: [
        {
          id: '1',
          name: 'Classic Cheeseburger',
          description: 'Beef patty with cheddar cheese, lettuce, tomato, and our special sauce',
          price: '£12.99',
          image: '/burger.jpeg',
          rating: 4.6
        },
        {
          id: '2',
          name: 'Bacon Deluxe',
          description: 'Beef patty with crispy bacon, caramelized onions, and BBQ sauce',
          price: '£14.99',
          image: '/chips.jpeg',
          rating: 4.8
        }
      ]
    },
    {
      category: 'Sides',
      items: [
        {
          id: '3',
          name: 'Crispy Fries',
          description: 'Hand-cut potato fries with sea salt',
          price: '£4.99',
          image: '/chips.jpeg',
          rating: 4.3
        }
      ]
    }
  ],
  reviews: [
    {
      id: '1',
      user: {
        name: 'John Doe',
        avatar: '/avatars/Alex.jpg'
      },
      rating: 5,
      comment: 'Amazing burgers! The meat was juicy and the fries were perfectly crispy.',
      date: '2 days ago'
    },
    {
      id: '2',
      user: {
        name: 'Jane Smith',
        avatar: '/avatars/Jaz.jpg'
      },
      rating: 4,
      comment: 'Great food and friendly service. Will definitely come back!',
      date: '1 week ago'
    }
  ]
};

function MenuItem({ item }: { item: any }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-start space-x-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-lg"
        />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-contentPrimary">{item.name}</h3>
              <p className="text-sm text-contentSecondary mt-1">{item.description}</p>
              <div className="flex items-center mt-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-contentSecondary ml-1">{item.rating}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-purpleKulaa">{item.price}</p>
              <Button variant="default" className="mt-2 text-xs">
                Add to Order
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Review({ review }: { review: any }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center space-x-3 mb-3">
        <img
          src={review.user.avatar}
          alt={review.user.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-contentPrimary">{review.user.name}</h4>
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        <span className="text-sm text-contentSecondary ml-auto">{review.date}</span>
      </div>
      <p className="text-contentPrimary">{review.comment}</p>
    </div>
  );
}

export default function RestaurantPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('menu');
  const [isLiked, setIsLiked] = useState(false);

  const restaurant = mockRestaurant; // In real app, fetch by params.id

  const tabs = [
    { id: 'menu', label: 'Menu' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'photos', label: 'Photos' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-purpleKulaa to-purple-600">
        <img
          src={restaurant.images[0]}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-xl opacity-90">{restaurant.cuisine}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Restaurant Info */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">{restaurant.rating}</span>
                  <span className="text-contentSecondary">({restaurant.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-contentSecondary">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {restaurant.location}
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    {restaurant.phone}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {restaurant.hours}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant={isLiked ? 'default' : 'plain'}
                  onClick={() => setIsLiked(!isLiked)}
                  className="flex items-center space-x-1"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{isLiked ? 'Liked' : 'Like'}</span>
                </Button>
                <Button variant="plain" className="flex items-center space-x-1">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </Button>
              </div>
            </div>
            <p className="text-contentPrimary">{restaurant.description}</p>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-lg mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-purpleKulaa text-purpleKulaa'
                        : 'border-transparent text-contentSecondary hover:text-contentPrimary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'menu' && (
                <div>
                  {restaurant.menu.map((category) => (
                    <div key={category.category} className="mb-8">
                      <h3 className="text-xl font-semibold text-contentPrimary mb-4">
                        {category.category}
                      </h3>
                      {category.items.map((item) => (
                        <MenuItem key={item.id} item={item} />
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-contentPrimary">
                      Reviews ({restaurant.reviews.length})
                    </h3>
                    <Button variant="default">Write a Review</Button>
                  </div>
                  {restaurant.reviews.map((review) => (
                    <Review key={review.id} review={review} />
                  ))}
                </div>
              )}

              {activeTab === 'photos' && (
                <div>
                  <h3 className="text-xl font-semibold text-contentPrimary mb-4">
                    Photos
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {restaurant.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Restaurant photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-purpleKulaa to-purple-600 rounded-lg p-6 text-white text-center">
            <h3 className="text-2xl font-bold mb-2">Ready to Order?</h3>
            <p className="mb-4 opacity-90">Experience the amazing food at {restaurant.name}</p>
            <div className="flex gap-4 justify-center">
              <Button variant="plain" className="bg-white text-purpleKulaa hover:bg-gray-100">
                Order Now
              </Button>
              <Button variant="default" className="bg-white text-purpleKulaa hover:bg-gray-100">
                Book a Table
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 