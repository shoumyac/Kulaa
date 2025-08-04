import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

export default function PushNotificationSettings() {
  const navigate = useNavigate();

  return (
    <SettingsPageLayout activeTab="notifications">
      {/* Back Button */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-purple-600 flex items-center hover:underline"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="ml-1">Back</span>
        </button>
      </div>

      {/* Page Title */}
      <h1 className="text-2xl font-semibold mb-8">Push notifications</h1>

      {/* Coming Soon Info */}
      <div className="text-sm text-gray-500">
        This feature is only available on the Kulaa mobile app and is coming
        soon.
      </div>
    </SettingsPageLayout>
  );
}
