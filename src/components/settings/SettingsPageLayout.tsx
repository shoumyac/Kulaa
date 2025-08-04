// components/layouts/SettingsPageLayout.tsx
import React from 'react';
import SocialSidebar from '@/components/SocialHome/SocialSidebar';
import SettingsSidebar from '@/components/settings/SettingsSidebar';

import useModalsStore from '@/stores/use-modals.store';
import LoginPromptModal from '../SocialHome/LoginPromptModal';

interface SettingsPageLayoutProps {
  activeTab: string;
  children: React.ReactNode;
}

const SettingsPageLayout: React.FC<SettingsPageLayoutProps> = ({
  activeTab,
  children,
}) => {
  const navigate = useNavigate();
  const { isLoginPromptModalOpen, closeLoginPromptModal } = useModalsStore();

  return (
    <div className="flex min-h-screen bg-white text-black">
      {/* Left Sidebar */}
      <SocialSidebar openPostModal={() => {}} />

      {/* Card Container */}
      <div className="flex-1 p-10">
        <div className="flex bg-white rounded-xl shadow-sm border border-gray-200 max-w-6xl mx-auto h-[90vh]">
          {/* Settings Sidebar */}
          <div className="w-72 border-r border-gray-100">
            <SettingsSidebar
              activeTab={activeTab}
              onTabChange={(tab) => {
                if (tab === activeTab) return;
                navigate(`/settings/${tab}`);
              }}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 p-10 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-white">
            {children}
          </div>
        </div>
      </div>
      {isLoginPromptModalOpen && (
        <LoginPromptModal onClose={closeLoginPromptModal} />
      )}
    </div>
  );
};

export default SettingsPageLayout;
