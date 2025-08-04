import { useEffect, useState } from 'react';
// import { useNavigate } from "react-router-dom";
import {
  getNotificationPreference,
  updateNotificationPreference,
  NotificationPreferences,
} from '@/config/NotificationAPI';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

function EmailNotificationSettings() {
  // const navigate = useNavigate();
  const [settings, setSettings] = useState({
    promotional: 'off',
    personalized: 'off',
    restaurant: 'off',
  });

  const userId = localStorage.getItem('userId');
  // const token = localStorage.getItem("token");
  // const username = localStorage.getItem("username");

  // UseEffect hook to get notification preferences when the component mounts
  useEffect(() => {
    if (!userId) {
      console.error('UserId is not available');
      return;
    }

    console.log('Fetching notification preferences for userId:', userId); // Log userId
    getNotificationPreference(userId)
      .then((response) => {
        console.log('Response data:', response);
        const [promoEmails, personalUpdates, restaurantUpdates] = response.data;

        setSettings({
          promotional: promoEmails ? 'on' : 'off',
          personalized: personalUpdates ? 'on' : 'off',
          restaurant: restaurantUpdates ? 'on' : 'off',
        });
      })
      .catch((error) => {
        console.error('Error fetching notification preferences', error);
      });
  }, [userId]);

  const handleChange = (name: string, value: string) => {
    setSettings((prev) => {
      const newSettings = { ...prev, [name]: value };

      // Prepare updatedSettings with proper fields
      const updatedSettings: NotificationPreferences = {
        userId: userId!,
        promoEmails: newSettings.promotional === 'on', // True if "on", false if "off"
        personalUpdates: newSettings.personalized === 'on',
        restaurantUpdates: newSettings.restaurant === 'on',
      };

      // Call API to update notification preferences
      updateNotificationPreference(updatedSettings)
        .then((response) => {
          console.log(
            'Notification preferences updated successfully',
            response.data
          );
        })
        .catch((error) => {
          console.error('Error updating notification preferences', error);
        });

      return newSettings;
    });
  };

  return (
    <SettingsPageLayout activeTab="notifications">
      {/* Back Button */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => window.history.back()}
          className="text-purple-600 flex items-center hover:underline"
        >
          <i className="fas fa-chevron-left mr-2" /> Back
        </button>
      </div>

      {/* Page Title */}
      <h1 className="text-2xl font-semibold mb-12">Email notifications</h1>

      {/* Notification Sections */}
      {[
        {
          title: 'Promotional Offers & Event Invitations',
          name: 'promotional',
        },
        {
          title: 'Personalised Recommendations & Updates',
          name: 'personalized',
        },
        {
          title: 'Restaurant Updates',
          name: 'restaurant',
        },
      ].map((section) => (
        <div className="mb-12" key={section.name}>
          <h2 className="text-base font-semibold mb-4">{section.title}</h2>

          <div className="flex items-center mb-3">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name={section.name}
                value="on"
                checked={
                  settings[section.name as keyof typeof settings] === 'on'
                }
                onChange={() => handleChange(section.name, 'on')}
                className="mr-2"
              />
              On
            </label>
          </div>

          <div className="flex items-center mb-3">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name={section.name}
                value="off"
                checked={
                  settings[section.name as keyof typeof settings] === 'off'
                }
                onChange={() => handleChange(section.name, 'off')}
                className="mr-2"
              />
              Off
            </label>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            Editing your links is only available on mobile. Visit the kulaa app
            and edit your profile to change the websites in your bio.
          </p>
        </div>
      ))}
    </SettingsPageLayout>
  );
}

export default EmailNotificationSettings;
