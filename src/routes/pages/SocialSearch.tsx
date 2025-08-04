import PostsTab from '@/components/SocialSearch/PostsTab';
import UsersTab from '@/components/SocialSearch/UsersTab';
import { useState } from 'react';
import DishesTab from '@/components/SocialSearch/DishTab';
import RestaurantTab from '@/components/SocialSearch/RestaurantTab';

function SocialSearch() {
  const [activeTab, setActiveTab] = useState<
    'Posts' | 'Users' | 'Dishes' | 'Restaurants'
  >('Posts'); // Tracks the current tab

  const handleTabClick = (
    tab: 'Posts' | 'Users' | 'Dishes' | 'Restaurants'
  ) => {
    setActiveTab(tab); // Update active tab
    // Additional navigation logic can be added here
  };

  return (
    <div className="flex h-screen">
      <main className="flex-1 p-8 overflow-auto">
        {/* Top Navigation Bar */}
        <nav className="bg-transparent">
          <div className="container mx-auto flex justify-center">
            <ul className="flex space-x-8 text-center">
              {/* Posts Tab */}
              <li
                className={`cursor-pointer py-2 px-4 text-lg ${
                  activeTab === 'Posts'
                    ? 'text-purple-600 font-bold border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => handleTabClick('Posts')}
              >
                Posts
              </li>

              {/* Users Tab */}
              <li
                className={`cursor-pointer py-2 px-4 text-lg ${
                  activeTab === 'Users'
                    ? 'text-purple-600 font-bold border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => handleTabClick('Users')}
              >
                Users
              </li>

              {/* Dishes Tab */}
              <li
                className={`cursor-pointer py-2 px-4 text-lg ${
                  activeTab === 'Dishes'
                    ? 'text-purple-600 font-bold border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => handleTabClick('Dishes')}
              >
                Dishes
              </li>

              {/* Restaurants Tab */}
              <li
                className={`cursor-pointer py-2 px-4 text-lg ${
                  activeTab === 'Restaurants'
                    ? 'text-purple-600 font-bold border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                onClick={() => handleTabClick('Restaurants')}
              >
                Restaurants
              </li>
            </ul>
          </div>
        </nav>
        {/* Content Section */}
        <div className="container mx-auto px-4 py-6 h-screen">
          {activeTab === 'Posts' && <PostsTab />}
          {activeTab === 'Users' && <UsersTab />}
          {activeTab === 'Dishes' && <DishesTab />}
          {activeTab === 'Restaurants' && <RestaurantTab />}
        </div>
      </main>
    </div>
  );
}

export default SocialSearch;
