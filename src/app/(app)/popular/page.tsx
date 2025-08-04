'use client';

import Link from 'next/link';

export default function PopularPage() {
  const popularItems = [
    {
      id: 1,
      title: 'Most Popular Restaurants',
      items: [
        { name: 'Smoking Goat Shoreditch', location: 'London', rating: 4.6, cuisine: 'Thai' },
        { name: 'Dishoom', location: 'London', rating: 4.8, cuisine: 'Indian' },
        { name: 'Franco Manca', location: 'London', rating: 4.4, cuisine: 'Pizza' },
        { name: 'Honest Burgers', location: 'London', rating: 4.5, cuisine: 'Burgers' },
        { name: 'Wagamama', location: 'London', rating: 4.3, cuisine: 'Japanese' }
      ]
    },
    {
      id: 2,
      title: 'Trending Dishes',
      items: [
        { name: 'Pad Thai', restaurant: 'Smoking Goat', price: '£12.50', cuisine: 'Thai' },
        { name: 'Black Daal', restaurant: 'Dishoom', price: '£8.50', cuisine: 'Indian' },
        { name: 'Margherita Pizza', restaurant: 'Franco Manca', price: '£7.50', cuisine: 'Italian' },
        { name: 'Honest Burger', restaurant: 'Honest Burgers', price: '£11.00', cuisine: 'American' },
        { name: 'Katsu Curry', restaurant: 'Wagamama', price: '£13.50', cuisine: 'Japanese' }
      ]
    },
    {
      id: 3,
      title: 'Top Rated by Users',
      items: [
        { name: 'The Ivy', location: 'London', rating: 4.9, cuisine: 'British' },
        { name: 'Hawksmoor', location: 'London', rating: 4.8, cuisine: 'Steakhouse' },
        { name: 'Gymkhana', location: 'London', rating: 4.7, cuisine: 'Indian' },
        { name: 'Sketch', location: 'London', rating: 4.6, cuisine: 'French' },
        { name: 'The Clove Club', location: 'London', rating: 4.5, cuisine: 'British' }
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Popular on Kulaa</h1>
        <p className="text-lg text-gray-600">
          Discover the most loved restaurants, dishes, and trending spots
        </p>
      </div>

      <div className="space-y-12">
        {popularItems.map((section) => (
          <section key={section.id}>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">{section.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    {item.rating && (
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm font-medium text-gray-700">{item.rating}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    {item.location && (
                      <p className="text-gray-600 text-sm">{item.location}</p>
                    )}
                    {item.restaurant && (
                      <p className="text-gray-600 text-sm">{item.restaurant}</p>
                    )}
                    {item.price && (
                      <p className="text-purple-600 font-semibold">{item.price}</p>
                    )}
                    <p className="text-gray-500 text-sm">{item.cuisine}</p>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <Link 
                      href="/search" 
                      className="text-purple-600 hover:text-purple-700 text-sm font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-700 p-8 rounded-lg text-white">
        <h2 className="text-2xl font-semibold mb-4">Join the Community</h2>
        <p className="text-purple-100 mb-6">
          Share your favorite spots and discover new ones with our growing community of food lovers.
        </p>
        <div className="flex gap-4">
          <Link 
            href="/sign-in-users" 
            className="bg-white text-purple-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            Sign Up
          </Link>
          <Link 
            href="/search" 
            className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition-colors font-medium"
          >
            Explore More
          </Link>
        </div>
      </div>
    </div>
  );
} 