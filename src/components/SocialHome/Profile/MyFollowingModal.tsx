import { useState, useEffect } from 'react';

import { api } from '@/config/api.ts';

interface FollowingUser {
  userId: string;
  username: string;
  avatar: string | null;
}

interface MyFollowingModalProps {
  onClose: () => void;
}

const MyFollowingModal: React.FC<MyFollowingModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [followingList, setFollowingList] = useState<FollowingUser[]>([]);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // Get the following list
  useEffect(() => {
    const fetchFollowing = async () => {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        console.error('No userId found in local storage.');
        return;
      }
      try {
        const response = await api.get(`/follower/getFollowing/${userId}`);
        // If response.data.data is null, default to an empty array
        const followingData: FollowingUser[] =
          response.data.data?.following || [];
        setFollowingList(followingData);
      } catch (error) {
        console.error('Error fetching following list', error);
      }
    };

    fetchFollowing();
  }, []);

  // Unfollow operation: call DELETE API and update the following list
  const handleUnfollow = async () => {
    if (selectedUser !== null) {
      const followerId = localStorage.getItem('userId');
      if (!followerId) {
        console.error('No userId found in local storage.');
        return;
      }
      try {
        await api.delete(
          `/follower/unfollow?followerId=${followerId}&followingId=${selectedUser}`
        );
        // Update the following list by removing the unfollowed user
        setFollowingList((prev) =>
          prev.filter((user) => user.userId !== selectedUser)
        );
        setSelectedUser(null);
        setShowConfirmPopup(false);
      } catch (error) {
        console.error('Error unfollowing user', error);
      }
    }
  };

  const handleCancelUnfollow = () => {
    setSelectedUser(null);
    setShowConfirmPopup(false);
  };

  const filteredFollowing = followingList.filter((user) =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center"
      onClick={onClose} // Close modal when clicking on the backdrop
    >
      <div
        className="w-[500px] bg-white rounded-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-center flex-grow">
            Your Following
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

        {/* Following List */}
        <ul className="space-y-6 max-h-[400px] overflow-y-auto">
          {filteredFollowing.map((user) => (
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
                  {/* If additional name info is needed, add it here */}
                </div>
              </Link>

              <button
                onClick={() => {
                  setSelectedUser(user.userId);
                  setShowConfirmPopup(true);
                }}
                className="px-4 py-2 bg-purpleKulaa hover:bg-purpleKulaa/80 text-white text-xs rounded-lg mr-4"
              >
                Unfollow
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
              onClick={handleCancelUnfollow}
            ></div>

            {/* Popup Content */}
            <div className="fixed inset-0 flex items-center justify-center z-40">
              <div className="w-80 bg-white rounded-[30px] p-6 text-center">
                <p className="text-sm font-bold mb-8">
                  Are you sure you want to unfollow this profile?
                </p>
                <div className="space-y-4">
                  <button
                    onClick={handleUnfollow}
                    className="hover:text-purpleKulaa text-sm font-medium"
                  >
                    Yes
                  </button>
                  <div className="border-t border-gray-300"></div>
                  <button
                    onClick={handleCancelUnfollow}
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

export default MyFollowingModal;
