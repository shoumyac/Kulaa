import { useState } from 'react';
import { FaRegBookmark, FaRegHeart, FaRegListAlt } from 'react-icons/fa';
import MyFollowingModal from '../../components/SocialHome/Profile/MyFollowingModal';
import MyFollowersModal from '../../components/SocialHome/Profile/MyFollowersModal';
import EditModal from '../../components/SocialHome/Profile/EditModal';
import {
  useGetFollower,
  useGetFollowing,
  useGetPostByUserId,
  useGetProfileByUserId,
  useUpdatePrivateProfile,
} from '@/data/use-user';
import useAuthStore from '@/stores/use-auth-store';
import { useGetFile, useGetFiles } from '@/data/use-get-file';
import accountIcon from '@/assets/account.png';
import { toastNotification } from '@/lib/utils';

function Profile() {
  const { user } = useAuthStore();

  const { data: userData } = useGetProfileByUserId(user?.userId);
  console.log(userData);
  const { data: followingData } = useGetFollowing({
    userId: userData?.userId || null,
  });
  const { data: followerData } = useGetFollower({
    userId: userData?.userId || null,
  });
  const { data: profilePicture, refetch: refetchProfilePicture } = useGetFile(
    userData?.profileImage || ''
  );
  const { data: postsData } = useGetPostByUserId({
    userId: userData?.userId || null,
  });

  const { data: postsImages } = useGetFiles(
    postsData?.map((post) => post.images[0]) || []
  );

  const { mutateAsync: updatePrivateProfile, isPending } =
    useUpdatePrivateProfile();

  const profileImage = profilePicture
    ? URL.createObjectURL(profilePicture)
    : accountIcon;

  const [selectedTab, setSelectedTab] = useState('posts');
  const [isPrivate, setIsPrivate] = useState(userData?.privateProfile);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<
    'dots' | 'edit' | 'following' | 'followers' | 'post' | null
  >(null);

  const openModal = (
    type: 'dots' | 'edit' | 'following' | 'followers' | 'post'
  ) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setModalType(null);
    setIsModalOpen(false);
  };

  const formatNumber = (num: number) =>
    num < 1000 ? num : `${(num / 1000).toFixed(1)}k`;

  const togglePrivacy = async () => {
    if (!userData) return;

    setIsPrivate(!isPrivate);
    try {
      await updatePrivateProfile({
        userId: userData.userId,
        id: userData.id,
        privateProfile: !userData.privateProfile,
      });
      toastNotification('Profile privacy updated successfully', 'success');
    } catch (err) {
      setIsPrivate(!isPrivate);
      console.error('Error toggling privacy:', err);
      toastNotification('Failed to update privacy', 'error');
    }
  };

  return (
    <div className="flex h-screen relative">
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto pb-36">
        <div className="flex flex-col items-center">
          {/* Display username from localStorage */}
          <h1 className="text-2xl font-bold text-purpleKulaa mb-4">
            @{userData?.userName}
          </h1>

          {/* Avatar & Followers/Following */}
          <div className="relative mb-4">
            <img
              src={profileImage}
              alt="User Avatar"
              className="w-36 h-36 rounded-full object-cover bg-gray-200"
            />
            <button
              className="absolute left-[-80px] top-1/2 transform -translate-y-1/2 text-center"
              onClick={() => openModal('following')}
            >
              <p className="text-black font-bold text-lg">
                {formatNumber(followingData?.total || 0)}
              </p>
              <p className="text-black text-sm">Following</p>
            </button>
            <button
              className="absolute right-[-80px] top-1/2 transform -translate-y-1/2 text-center"
              onClick={() => openModal('followers')}
            >
              <p className="text-black font-bold text-lg">
                {formatNumber(followerData?.total || 0)}
              </p>
              <p className="text-black text-sm">Follower</p>
            </button>
          </div>

          <div className="flex items-center mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                disabled={isPending}
                checked={isPrivate}
                onChange={togglePrivacy}
                className="h-4 w-4"
              />
              <span className="text-sm text-gray-700">Private Profile</span>
            </label>
          </div>

          {/* Display user name and bio */}
          <h2 className="text-lg font-bold text-black mb-2">
            {userData?.userName}
          </h2>
          <p className="text-sm text-black mb-8">{userData?.bio}</p>

          {/* Button section */}
          <div className="flex space-x-4 mb-8">
            <button
              className="w-36 h-10 border-2 border-purpleKulaa text-purpleKulaa font-bold rounded-md"
              onClick={() => openModal('edit')}
            >
              Edit
            </button>
            <button className="w-36 h-10 bg-black text-white font-bold rounded-md">
              Share
            </button>
          </div>

          <div className="w-3/4 border-t border-gray-300 mb-8"></div>

          {/* Tab section */}
          <div className="flex justify-center space-x-4 mb-8">
            {['posts', 'liked', 'saved'].map((tab) => (
              <div
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`flex items-center justify-center w-[125px] h-[40px] rounded-md cursor-pointer ${
                  selectedTab === tab
                    ? 'bg-[#D4B9EF1A] text-black'
                    : 'bg-white text-black'
                }`}
              >
                {tab === 'posts' && <FaRegListAlt />}
                {tab === 'liked' && <FaRegHeart />}
                {tab === 'saved' && <FaRegBookmark />}
              </div>
            ))}
          </div>

          {/* Posts section */}
          <div>
            <div className="flex items-center justify-start mb-4">
              <span className="text-black text-sm mr-2">Sorted by</span>
              <select className="text-black border rounded-md p-1">
                <option>Default ↑↓</option>
                <option>Post time ↑↓</option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {postsData?.map((post, index) => (
                <div
                  key={index}
                  className="w-[301.13px] h-[320.56px] bg-gray-200 cursor-pointer rounded-lg overflow-hidden"
                  onClick={() => console.log(`Post ID: ${post.id}`)}
                >
                  <img
                    src={
                      postsImages?.[index]
                        ? URL.createObjectURL(postsImages?.[index].data)
                        : ''
                    }
                    alt={`Post ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
        >
          <div onClick={(e) => e.stopPropagation()}>
            {/* Render modal based on modalType */}
            {modalType === 'edit' && (
              <EditModal
                onClose={closeModal}
                avatar={profileImage}
                onUpdateSuccess={() => {
                  refetchProfilePicture();
                }}
              />
            )}
            {modalType === 'following' && (
              <MyFollowingModal onClose={closeModal} />
            )}
            {modalType === 'followers' && (
              <MyFollowersModal onClose={closeModal} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
