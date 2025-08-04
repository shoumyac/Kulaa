import { useState, useEffect } from 'react';
import {
  getAccountPrivacy,
  updateAccountPrivacy,
} from '../../../config/ProfileAPI';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const PrivacyAndSecurity = () => {
  const [isPrivate, setIsPrivate] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchPrivacySettings = async () => {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        console.error('User ID not found in localStorage');
        setIsLoading(false);
        return;
      }

      try {
        const response = await getAccountPrivacy(userId);
        if (response.code === 200) {
          setIsPrivate(response.data);
        } else {
          console.error('Error fetching account privacy:', response.message);
        }
      } catch (error) {
        console.error('Error fetching privacy settings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrivacySettings();
  }, []);

  const handlePrivacyToggle = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('User ID not found in localStorage');
      return;
    }

    setIsUpdating(true);
    try {
      const response = await updateAccountPrivacy({
        userId,
        accountPrivacy: !isPrivate,
      });

      if (response.code === 200) {
        setIsPrivate(!isPrivate);
      } else {
        console.error('Error updating account privacy:', response.message);
      }
    } catch (error) {
      console.error('Error updating privacy settings:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUnblock = (username: string) => {
    // Here you would typically send an API request to unblock the user
    console.log('Unblocked user:', username);
  };

  const blockedUsers = [
    {
      id: 1,
      username: '@andrewfood',
      imageUrl: 'https://picsum.photos/50?random=1',
    },
    {
      id: 2,
      username: '@andrewfood',
      imageUrl: 'https://picsum.photos/50?random=2',
    },
    {
      id: 3,
      username: '@andrewfood',
      imageUrl: 'https://picsum.photos/50?random=3',
    },
    {
      id: 4,
      username: '@andrewfood',
      imageUrl: 'https://picsum.photos/50?random=4',
    },
  ];

  if (isLoading) {
    return (
      <SettingsPageLayout activeTab="privacy-security">
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#7C3AED]"></div>
        </div>
      </SettingsPageLayout>
    );
  }

  return (
    <SettingsPageLayout activeTab="privacy-security">
      <div className="w-full">
        {/* Privacy Header */}
        <h1 className="text-2xl font-medium text-center mb-16">Privacy</h1>

        {/* Account Privacy Section */}
        <div className="mb-16">
          <h2 className="text-xl font-medium mb-4">Account Privacy</h2>

          <p className="text-gray-600 mb-4">
            When your account is set to public, your profile and posts are
            accessible to anyone, whether they're on or off kulaa, even if they
            don't have a kulaa account.
          </p>

          <p className="text-gray-600 mb-4">
            If your account is private, only the followers you approve can view
            what you share, including your photos or videos that appear on
            hashtag and location pages, as well as your followers and following
            lists. Some basic information on your profile, like your profile
            picture and username, remains visible to everyone on and off kulaa.
          </p>

          {/* Toggle Switch */}
          <div className="flex justify-end items-center">
            {isUpdating && (
              <div className="mr-4 animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#7C3AED]"></div>
            )}
            <label className="inline-flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={isPrivate}
                  onChange={handlePrivacyToggle}
                  disabled={isUpdating}
                />
                <div className="w-14 h-7 bg-gray-200 rounded-full peer peer-checked:bg-[#7C3AED]"></div>
                <div className="absolute w-5 h-5 bg-white rounded-full left-1 top-1 peer-checked:left-8 transition-all"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Blocked List Section */}
        <div>
          <h2 className="text-xl font-medium mb-6">Blocked List</h2>

          {/* Blocked Users */}
          <div className="space-y-4">
            {blockedUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <img
                    src={user.imageUrl}
                    alt="Profile picture"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <span className="text-[#7C3AED]">{user.username}</span>
                </div>
                <button
                  className="border border-gray-300 rounded-lg px-6 py-2 text-[#7C3AED]"
                  onClick={() => handleUnblock(user.username)}
                >
                  Unblock
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

export default PrivacyAndSecurity;
