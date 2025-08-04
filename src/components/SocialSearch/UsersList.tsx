import accountIcon from '@/assets/account.png';
interface User {
  username: string;
  name: string;
  mutuals: string;
  isFollowing: boolean; // Indicates whether the logged-in user is following the user
  isFollower: boolean; // Indicates whether the user is a follower of the logged-in user
  profileImage: string;
}

interface UsersListProps {
  users: User[];
  onFollowToggle: (index: number) => void; // Callback function for toggling follow state
}

const UsersList: React.FC<UsersListProps> = ({ users, onFollowToggle }) => {
  return (
    <>
      {/* Users List */}
      <ul className="space-y-4">
        {users.map((user, index) => (
          <li
            key={index}
            className="flex items-center justify-between space-x-4"
          >
            {/* Profile Info */}
            <div className="flex items-center space-x-4">
              <img
                src={user.profileImage}
                alt={user.name}
                onError={(e) => (e.currentTarget.src = accountIcon)}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="text-purpleKulaa font-semibold text-base">
                  {user.username}
                </p>
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <span className="text-gray-400">|</span>
                  <p className="text-gray-600 text-sm">{user.mutuals}</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <button
              onClick={() => onFollowToggle(index)}
              className={`px-4 py-2 border rounded-full w-36 text-sm ${
                user.isFollowing
                  ? 'bg-white hover:bg-purple-100 border-purpleKulaa text-purpleKulaa'
                  : user.isFollower
                    ? 'bg-purpleKulaa hover:bg-purpleKulaa/80 text-white'
                    : 'bg-purpleKulaa hover:bg-purpleKulaa/80 text-white'
              }`}
            >
              {user.isFollowing
                ? 'Remove'
                : user.isFollower && !user.isFollowing
                  ? 'Follow Back'
                  : 'Follow'}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default UsersList;
