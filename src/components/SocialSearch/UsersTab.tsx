import searchIcon from '@/assets/searchIcon.svg';
import { useState } from 'react';
import UsersList from './UsersList';

function UsersTab() {
  // Search bar
  const [searchQuery, setSearchQuery] = useState('');

  // Recent users list (To be integrated with API)
  const [recentUsers, setRecentUsers] = useState([
    {
      username: '@andrewfood',
      name: 'Andrew Food',
      mutuals: 'followed by Zac Food +26 other mutuals',
      isFollowing: false,
      isFollower: false,
      profileImage: 'https://via.placeholder.com/48',
    },
    {
      username: '@janesmith',
      name: 'Jane Smith',
      mutuals: 'followed by Mike Doe +10 other mutuals',
      isFollowing: true,
      isFollower: false,
      profileImage: 'https://via.placeholder.com/48',
    },
    {
      username: '@johnbrown',
      name: 'John Brown',
      mutuals: 'followed by Emma Stone +5 other mutuals',
      isFollowing: false,
      isFollower: false,
      profileImage: 'https://via.placeholder.com/48',
    },
  ]);

  const handleRecentFollowToggle = (index: number) => {
    setRecentUsers((prevUsers) =>
      prevUsers.map((user, i) =>
        i === index ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  // Suggested users list (To be integrated with API)
  const [suggestedUsers, setSuggestedUsers] = useState([
    {
      username: '@zacfood',
      name: 'Zac Food',
      mutuals: 'followed by Andrew Food +31 other mutuals',
      isFollowing: false,
      isFollower: true,
      profileImage: 'https://via.placeholder.com/48',
    },
    {
      username: '@walterpink',
      name: 'Walter Pink',
      mutuals: 'followed by Mike Doe +8 other mutuals',
      isFollowing: false,
      isFollower: false,
      profileImage: 'https://via.placeholder.com/48',
    },
  ]);

  const handleSuggestedFollowToggle = (index: number) => {
    setSuggestedUsers((prevUsers) =>
      prevUsers.map((user, i) =>
        i === index ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  return (
    <div className="flex px-[18%] flex-col h-screen">
      {/* Search Bar */}
      <div className="mt-6 flex h-16 w-full  justify-center">
        <div className="relative w-full h-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3">
            <img src={searchIcon} alt="Search Icon" />
          </div>
          <input
            type="search"
            id="location-search"
            className="block p-2.5 pl-12 w-full z-20 text-sm text-black placeholder:text-contentTertiary rounded-3xl border-2 focus-visible:outline-0 h-full"
            placeholder="Find other users"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchQuery(e.target.value)
            }
            required
          />

          <div className="flex flex-row absolute top-0 end-0 h-full">
            <button
              type="submit"
              className="h-full leading-none items-center flex py-2.5 px-6 text-sm font-normal text-[#FBFBFB] bg-purpleKulaa rounded-3xl hover:bg-purpleKulaa/80"
            >
              Search
            </button>
          </div>
        </div>
      </div>
      {/* Recent Users */}
      <div className="w-full max-w-3xl mx-auto rounded-lg p-4 space-y-6">
        <h2 className="text-gray-700 font-normal text-lg">Recent</h2>
        <UsersList
          users={recentUsers}
          onFollowToggle={handleRecentFollowToggle}
        />
      </div>
      {/* Upload Contacts */}
      <div className="text-center text-base mt-8">
        <button className="bg-purpleKulaa hover:bg-purpleKulaa/80 text-white px-6 py-3 rounded-full">
          Upload Contacts
        </button>
        <p className="text-gray-500 my-2 text-sm">
          Upload your phone contacts to find friends on Kulaa
        </p>
      </div>
      {/* Suggested Users */}
      <div className="w-full max-w-3xl mx-auto rounded-lg p-4 space-y-6">
        <h2 className="text-gray-700 font-normal text-lg">Suggested</h2>
        <UsersList
          users={suggestedUsers}
          onFollowToggle={handleSuggestedFollowToggle}
        />
      </div>
    </div>
  );
}

export default UsersTab;
