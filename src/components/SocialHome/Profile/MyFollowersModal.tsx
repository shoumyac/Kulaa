import { useState, useEffect } from 'react';

import { api } from '@/config/api.ts';

interface Follower {
  userId: string;
  username: string;
  avatar: string | null;
}

interface MyFollowersModalProps {
  onClose: () => void;
}

const MyFollowersModal: React.FC<MyFollowersModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [followersList, setFollowersList] = useState<Follower[]>([]);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // Get the followers list using the API endpoint
  useEffect(() => {
    const fetchFollowers = async () => {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        console.error('No userId found in local storage.');
        return;
      }
      try {
        const token = localStorage.getItem('token');
        const response = await api.get(`/follower/getFollower/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // Assuming the API returns data with structure:
        // { code: 200, message: "success", data: { total: number, follower: Follower[], userId: string } }
        const followersData: Follower[] = response.data.data?.follower || [];
        setFollowersList(followersData);
      } catch (error) {
        console.error('Error fetching followers list', error);
      }
    };

    fetchFollowers();
  }, []);

  // Unfollow operation: call DELETE endpoint using the selected follower's userId and the current user's userId
  const handleRemove = async () => {
    if (selectedUser !== null) {
      const localUserId = localStorage.getItem('userId');
      if (!localUserId) {
        console.error('No userId found in local storage.');
        return;
      }
      try {
        const token = localStorage.getItem('token');
        await api.delete(
          `/follower/unfollow?followerId=${selectedUser}&followingId=${localUserId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        // Update the followers list by removing the unfollowed user
        setFollowersList((prev) =>
          prev.filter((user) => user.userId !== selectedUser)
        );
        setSelectedUser(null);
        setShowConfirmPopup(false);
      } catch (error) {
        console.error('Error removing follower', error);
      }
    }
  };

  const handleCancelRemove = () => {
    setSelectedUser(null);
    setShowConfirmPopup(false);
  };

  const filteredFollowers = followersList.filter((user) =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center"
      onClick={onClose} // Close modal when clicking on the backdrop
    >
      <div
        className="w-[500px] bg-white rounded-lg p-6"
        onClick={(e) => e.stopPropagation()} // Prevent click event propagation
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-center flex-grow">
            Your Followers
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-300 mb-8"></div>

        {/* Search Bar */}
        <div className="relative bg-gray-200 rounded-lg p-2 mb-10 w-full">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent outline-none text-gray-700 px-4"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-300 text-gray-500 rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-400"
            >
              ✕
            </button>
          )}
        </div>

        {/* Followers List */}
        <ul className="space-y-6 max-h-[400px] overflow-y-auto">
          {filteredFollowers.map((user) => (
            <li key={user.userId} className="flex items-center justify-between">
              <Link
                to={`/profile/${user.userId}`}
                className="flex items-center space-x-4"
              >
                <img
                  src={user.avatar || 'https://via.placeholder.com/150'}
                  alt={user.username}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-purpleKulaa font-semibold text-base">
                    {user.username}
                  </p>
                  <p className="text-[#262626] text-sm">{user.username}</p>
                </div>
              </Link>
              <button
                onClick={() => {
                  setSelectedUser(user.userId);
                  setShowConfirmPopup(true);
                }}
                className="px-4 py-2 bg-white hover:bg-purple-100 text-purpleKulaa border-purpleKulaa border text-xs rounded-lg mr-4"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        {/* Confirmation Popup */}
        {showConfirmPopup && (
          <div>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-30"
              onClick={handleCancelRemove}
            ></div>
            {/* Popup Content */}
            <div className="fixed inset-0 flex items-center justify-center z-40">
              <div className="w-80 bg-white rounded-[30px] p-6 text-center">
                <p className="text-sm font-bold mb-8">
                  Are you sure you want to remove this follower?
                </p>
                <div className="space-y-4">
                  <button
                    onClick={handleRemove}
                    className="hover:text-purpleKulaa text-sm font-medium"
                  >
                    Yes
                  </button>
                  <div className="border-t border-gray-300"></div>
                  <button
                    onClick={handleCancelRemove}
                    className="hover:text-purpleKulaa text-sm font-medium"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFollowersModal;
