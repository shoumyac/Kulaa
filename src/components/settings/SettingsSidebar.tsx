import kulaaLogo from '@/assets/kulaa-logo.png';

import { useState } from 'react';
import useAuthStore from '@/stores/use-auth-store';

interface SettingsSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const SettingsSidebar = ({ activeTab, onTabChange }: SettingsSidebarProps) => {
  const navigate = useNavigate();
  const { logout, isAuthUser } = useAuthStore();
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  const handleSignOut = () => {
    setShowSignOutConfirm(true);
  };

  const confirmSignOut = () => {
    // TODO: Remove this after zustand is implemented well
    localStorage.removeItem('token');
    localStorage.removeItem('userId');

    logout();
    navigate('/sign-in-users');
  };

  let menuItems = [
    { id: 'edit-profile', label: 'Edit profile' },
    { id: 'personal-info', label: 'Personal information' },
    {
      id: 'taste-preferences',
      label: 'Taste preferences',
      path: 'questionnaire/cuisines',
    },
    { id: 'notifications', label: 'Notifications', path: 'notifications' },
    { id: 'privacy-security', label: 'Privacy and security' },
    { id: 'about', label: 'About' },
    { id: 'report-problem', label: 'Report a problem' },
    { id: 'sign-out', label: 'Sign out', onClick: handleSignOut },
  ];

  if (!isAuthUser) {
    menuItems = menuItems.filter((item) => item.id === 'about');
  }

  return (
    <>
      <div className="w-72 min-w-[17rem] border-r border-[#E5E7EB]">
        {/* Logo and Title */}
        <div className="p-6 border-b border-[#E5E7EB]">
          <div className="flex items-center">
            <img src={kulaaLogo} alt="Kulaa" className="w-10 h-10" />
          </div>
          <h2 className="mt-4 text-lg font-medium">Account Settings</h2>
        </div>

        {/* Settings Menu */}
        <div>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() =>
                item.onClick
                  ? item.onClick()
                  : onTabChange(item.path ?? item.id)
              }
              className={`block w-full text-left px-6 py-4 border-l-4 ${
                activeTab === item.id
                  ? 'border-black bg-gray-50 text-black'
                  : 'border-transparent hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-medium mb-4">Confirm Sign Out</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to sign out?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowSignOutConfirm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={confirmSignOut}
                className="px-4 py-2 bg-[#8A3FFC] text-white rounded hover:bg-[#7B2FE0]"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SettingsSidebar;
