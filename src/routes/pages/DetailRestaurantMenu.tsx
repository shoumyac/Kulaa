import FoodItemCard from '@/components/food-item-card';
import { useState } from 'react';

// Sample food item data
const foodItems = [
  {
    id: 1,
    name: 'Mie Gacoan',
    category: 'Sweet & spicy noodle',
    price: 14.99,
    rating: 4.9,
    userRating: 4.8,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    spicyLevel: 2,
    tags: ['Spicy'],
  },
  {
    id: 2,
    name: 'Mie Gacoan',
    category: 'Sweet & spicy noodle',
    price: 14.99,
    rating: 4.9,
    userRating: 4.8,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    spicyLevel: 2,
    tags: ['Spicy'],
  },
  {
    id: 3,
    name: 'Mie Gacoan',
    category: 'Sweet & spicy noodle',
    price: 14.99,
    rating: 4.9,
    userRating: 4.8,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    spicyLevel: 2,
    tags: ['Spicy'],
  },
  {
    id: 4,
    name: 'Mie Gacoan',
    category: 'Sweet & spicy noodle',
    price: 14.99,
    rating: 4.9,
    userRating: 4.8,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bm9vZGxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    spicyLevel: 2,
    tags: ['Spicy'],
  },
];

export default function DetailRestaurant() {
  const [activeTab, setActiveTab] = useState<'overview' | 'menu'>('menu');
  const [activeMenuTab, setActiveMenuTab] = useState<string>('Starters');
  const [activeFilterTab, setActiveFilterTab] = useState<string>('Rating');
  // Get openPostModal function from context

  return (
    <div className="flex h-screen bg-white">
      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-36">
        <div className="px-4">
          {/* Restaurant Header */}
          <div className="pt-12 px-4">
            <h1 className="text-2xl font-bold mb-2">Mie Gacoan Jimbaran</h1>
            <div className="flex items-center text-sm mb-4">
              <div className="flex items-center mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-yellow-400 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>4.9</span>
              </div>
              <div className="flex items-center mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-500 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>7.6 km from you</span>
              </div>
              <div className="flex items-center mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-500 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Jl. Raya Kampus Unud, Jimbaran</span>
              </div>
              <div className="flex items-center mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-500 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>09:00 am - 09:00 pm</span>
              </div>
              <div className="border border-green-600 text-green-600 rounded-full text-xs px-2 py-1">
                Open
              </div>
            </div>
          </div>

          {/* Restaurant Image */}
          <div className="relative h-96 mb-4 mx-4 w-2/3 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
              alt="Mie Gacoan Jimbaran"
              className="w-full h-full object-cover"
            />

            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
            <div className="absolute top-1/2 left-4 transform -translate-y-1/2 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className=" border-gray-200 px-4 w-[69%]">
            <div className="flex justify-between items-center">
              <div className="flex w-full">
                <button
                  className={`py-4 text-sm w-[20%] flex justify-center font-medium ${
                    activeTab === 'overview'
                      ? 'text-purple-600 border-b-2 border-purple-600 font-semibold'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab('overview')}
                >
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Overview & Rating
                  </div>
                </button>
                <button
                  className={`py-4 text-sm w-[20%] flex justify-center font-medium ${
                    activeTab === 'menu'
                      ? 'text-purple-600 border-b-2 border-purple-600 font-semibold'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab('menu')}
                >
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    Menu
                  </div>
                </button>
              </div>
              <button className="bg-purple-600 text-white px-7 h-10 rounded-lg">
                Book
              </button>
            </div>
          </div>

          {/* Content based on active tab */}
          {activeTab === 'menu' && (
            <div className="px-4 pt-4">
              <h2 className="text-lg font-bold mb-4">Full Menu</h2>

              {/* Menu Categories */}
              <div className="flex pb-2 mb-4 ">
                {['Starters', 'Main', 'Side Dish', 'Drink', 'Dessert'].map(
                  (category) => (
                    <button
                      key={category}
                      className={`px-4 py-2 text-sm whitespace-nowrap pb-4 ${
                        activeMenuTab === category
                          ? ' text-purple-700 font-medium w-1/5 border-b-2 border-purple-600 font-semibold'
                          : 'text-gray-600 w-1/5 border-b-2 border-white'
                      }`}
                      onClick={() => setActiveMenuTab(category)}
                    >
                      {category}
                    </button>
                  )
                )}
              </div>

              {/* Filter Tabs */}
              <div className="flex space-x-4 overflow-x-auto pb-2 mb-6 scrollbar-hide">
                {['Rating', 'Friends reviews', 'Suggested For Me'].map(
                  (filter) => (
                    <button
                      key={filter}
                      className={`px-4 py-3 text-xs rounded-full whitespace-nowrap ${
                        activeFilterTab === filter
                          ? 'bg-purple-200 text-purple-600 border border-purple-600'
                          : 'bg-white text-gray-600 border border-gray-200'
                      }`}
                      onClick={() => setActiveFilterTab(filter)}
                    >
                      {filter}
                    </button>
                  )
                )}
              </div>

              <div className="flex items-start">
                {/* Food Items */}
                <div className="grid grid-cols-2 gap-4 w-[70%]">
                  {foodItems.map((item) => (
                    <FoodItemCard key={item.id} />
                  ))}
                </div>
                {/* Legend */}
                <div className="ml-4 rounded-lg">
                  <div className="p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h2 className="text-xl font-semibold mb-4">Legend</h2>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="border text-sm border-green-600 w-10 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold mr-3">
                          H
                        </div>
                        <span className="text-sm">Halal</span>
                      </div>
                      <div className="flex items-center">
                        <div className="border text-sm border-green-600 w-10 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold mr-3">
                          V
                        </div>
                        <span className="text-sm">Vegetarian</span>
                      </div>
                      <div className="flex items-center">
                        <div className="border text-sm border-green-600 w-10 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold mr-3">
                          GF
                        </div>
                        <span className="text-sm">Gluten-free</span>
                      </div>
                      <div className="flex items-center">
                        <div className="border border-amber-600 text-sm w-10 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-semibold mr-3">
                          N
                        </div>
                        <span className="text-sm">Nuts</span>
                      </div>
                      <div className="flex items-center">
                        <div className="border border-blue-600 text-sm w-10 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold mr-3">
                          DF
                        </div>
                        <span className="text-sm">Dairy-free</span>
                      </div>
                      <div className="flex items-center">
                        <div className="border border-blue-600 text-sm w-10 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold mr-3">
                          P
                        </div>
                        <span className="text-sm">Pescetarian</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white mr-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                          </svg>
                        </div>
                        <span className="text-sm">Suggested For You</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="px-4 pt-4">
              <h2 className="text-lg font-bold mb-4">Overview & Rating</h2>
              <p className="text-gray-600 mb-4">
                Mie Gacoan Jimbaran is a popular Indonesian restaurant known for
                its delicious spicy noodles and vibrant atmosphere.
              </p>
              {/* Add more overview content here */}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
