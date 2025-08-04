import { useState, useEffect } from 'react';
import { FiLock } from 'react-icons/fi';

import { api } from '@/config/api.ts';

interface UserFollowerModalProps {
  onClose: () => void;
  userId: string;
  isPrivate: boolean;
  isFollowing: boolean;
}

interface Follower {
  userId: string;
  username: string;
  avatar: string | null;
  isFollowing: boolean;
  isFollower: boolean;
}

const UserFollowerModal: React.FC<UserFollowerModalProps> = ({
  onClose,
  userId,
  isPrivate,
  isFollowing,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [followersList, setFollowersList] = useState<Follower[]>([]);
  const [, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFollowers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await api.get(`/follower/getFollower/${userId}`);

        console.log('API Response:', response.data);

        const followersData: Follower[] = response.data.data?.followers || [];
        setFollowersList(followersData);
      } catch (error) {
        console.error('Error fetching followers list:', error);
        setError('Failed to fetch followers');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchFollowers();
    }
  }, [userId]);

  const handleToggleFollow = async (
    followerId: string,
    currentStatus: boolean
  ) => {
    try {
      if (currentStatus) {
        await api.delete(
          `/follower/unfollow?followerId=${followerId}&followingId=${userId}`
        );
      } else {
        await api.post(`/follower/follow`, { followerId, followingId: userId });
      }

      setFollowersList((prev) =>
        prev.map((user) =>
          user.userId === followerId
            ? { ...user, isFollowing: !currentStatus }
            : user
        )
      );
    } catch (error) {
      console.error('Error toggling follow:', error);
    }
  };

  const filteredFollowers = followersList.filter((user) =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center"
      onClick={onClose} // Close modal when clicking on the backdrop
    >
      {/* Following Modal Content */}
      <div
        className="w-[500px] bg-white rounded-lg p-6"
        onClick={(e) => e.stopPropagation()} // Prevent click events inside the modal from propagating to the backdrop
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-center flex-grow">
            @{userId}'s Followers
          </h2>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-300 mb-8"></div>

        {/* Check private / Following */}
        {isPrivate && !isFollowing ? (
          <div className="flex flex-col items-center justify-center mt-5">
            <div className="w-24 h-24 flex items-center justify-center rounded-full border-4 border-black">
              <FiLock className="w-12 h-12 text-black" />
            </div>
            <div className="text-center text-black text-lg py-3">
              Private account <br /> Request to follow to see the list.
            </div>
          </div>
        ) : (
          <>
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
                <li
                  key={user.userId}
                  className="flex items-center justify-between"
                >
                  <Link
                    to={`/user/${user.userId}`}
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
                      <p className="text-[#262626] text-sm">@{user.username}</p>
                    </div>
                  </Link>

                  {/* Follow / Unfollow Button */}
                  <button
                    onClick={() =>
                      handleToggleFollow(user.userId, user.isFollowing)
                    }
                    className={`px-4 py-2 text-xs rounded-lg mr-4 border w-28 ${
                      user.isFollowing
                        ? 'text-red-500 border-red-500 hover:bg-red-100'
                        : user.isFollower
                          ? 'bg-purpleKulaa hover:bg-purpleKulaa/80 text-white'
                          : 'bg-purpleKulaa hover:bg-purpleKulaa/80 text-white'
                    }`}
                  >
                    {user.isFollowing
                      ? 'Unfollow'
                      : user.isFollower && !user.isFollowing
                        ? 'Follow Back'
                        : 'Follow'}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default UserFollowerModal;
