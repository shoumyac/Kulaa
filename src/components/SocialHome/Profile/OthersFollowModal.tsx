import { useState } from 'react';


interface OthersFollowModalProps {
  onClose: () => void;
  header: string;
}

const OthersFollowModal: React.FC<OthersFollowModalProps> = ({
  onClose,
  header,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const [users, setUsers] = useState([
    {
      id: 'mockUserId1',
      name: 'Andrew Food',
      username: '@andrewfood',
      isFollowing: false,
      isFollower: false,
      avatar: 'https://via.placeholder.com/150',
    },
    {
      id: 'mockUserId2',
      name: 'Jane Doe',
      username: '@janedoe',
      isFollowing: true,
      isFollower: false,
      avatar: 'https://via.placeholder.com/150',
    },
    {
      id: 'mockUserId3',
      name: 'John Brown',
      username: '@johnbrown',
      isFollowing: false,
      isFollower: false,
      avatar: 'https://via.placeholder.com/150',
    },
    {
      id: 'mockUserId4',
      name: 'Sven Green',
      username: '@svengreen',
      isFollowing: false,
      isFollower: true,
      avatar: 'https://via.placeholder.com/150',
    },
  ]);

  // Unfollow user

  const handleFollowToggle = (userId: string) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  };

  const filteredFollowing = users.filter((user) =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center"
      onClick={onClose} // Close modal when clicking on the backdrop
    >
      {/* Following Modal Content */}
      <div
        className="w-[500px] bg-white rounded-lg p-6"
        onClick={(e) => e.stopPropagation()} // Prevent click events inside the modal from propagating to the backdrop
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-center flex-grow">{header}</h2>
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
            <li key={user.id} className="flex items-center justify-between">
              <Link
                to={`/profile/${user.id}`}
                className="flex items-center space-x-4"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-purpleKulaa font-semibold text-base">
                    {user.username}
                  </p>
                  <p className="text-[#262626] text-sm">{user.name}</p>
                </div>
              </Link>

              <button
                onClick={() => {
                  handleFollowToggle(user.id);
                }}
                className={`px-4 py-2 text-xs rounded-lg mr-4 border w-28 ${
                  user.isFollowing
                    ? 'bg-white hover:bg-purple-100 border-purpleKulaa text-purpleKulaa'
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
      </div>
    </div>
  );
};

export default OthersFollowModal;
