// SuggestedFriends Component
const SuggestedFriends = () => {
  const friends = [
    { id: 1, name: 'Ada', avatar: 'avatars/Ada.jpg' },
    { id: 2, name: 'Alex', avatar: 'avatars/Alex.jpg' },
    { id: 3, name: 'Jaz', avatar: 'avatars/Jaz.jpg' },
    { id: 4, name: 'Joshua', avatar: 'avatars/Joshua.jpg' },
  ];

  return (
    <div className="p-4 rounded-md">
      <h3 className="text-center text-lg font-medium mb-3">
        Suggested Friends
      </h3>
      <div className="flex items-center justify-center space-x-6 cursor-pointer">
        {friends.map((friend) => (
          <div key={friend.id} className="text-center">
            <img
              src={friend.avatar}
              alt={friend.name}
              className="w-12 h-12 rounded-full mx-auto"
            />
            <p className="text-sm mt-2">{friend.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestedFriends;
