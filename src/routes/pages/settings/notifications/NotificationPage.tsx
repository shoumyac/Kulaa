// components/settings/NotificationPage.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const NotificationPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <SettingsPageLayout activeTab="notifications">
      <div className="w-full">
        <h1 className="text-2xl font-medium mb-8">Notifications</h1>
        <div className="space-y-4">
          <div onClick={() => navigate('/settings/notifications/email')}>
            <NotificationCard title="Email notifications" />
          </div>
          <div onClick={() => navigate('/settings/notifications/push')}>
            <NotificationCard title="Push notifications" />
          </div>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

const NotificationCard = ({ title }: { title: string }) => (
  <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
    <span>{title}</span>
    <button className="text-gray-400">
      <i className="fas fa-chevron-right"></i>
    </button>
  </div>
);

export default NotificationPage;
