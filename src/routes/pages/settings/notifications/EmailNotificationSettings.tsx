import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';
import {
  useGetEmailNotificationPreference,
  useUpdateEmailNotificationPreference,
} from '@/data/use-settings';
import { useEffect } from 'react';
import { toastNotification } from '@/lib/utils';

// Define the validation schema with Zod
const notificationSettingsSchema = z.object({
  promotional: z.enum(['on', 'off']),
  personalized: z.enum(['on', 'off']),
  restaurant: z.enum(['on', 'off']),
});

// Infer the type from the schema
type NotificationSettingsForm = z.infer<typeof notificationSettingsSchema>;

function EmailNotificationSettings() {
  const { data: notificationPreference } = useGetEmailNotificationPreference();
  const { mutateAsync: updateNotificationPreference, isPending } =
    useUpdateEmailNotificationPreference();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<NotificationSettingsForm>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: {
      promotional: 'off', // Set default values
      personalized: 'off',
      restaurant: 'off',
    },
  });

  useEffect(() => {
    if (notificationPreference) {
      setValue('promotional', notificationPreference[0] ? 'on' : 'off');
      setValue('personalized', notificationPreference[1] ? 'on' : 'off');
      setValue('restaurant', notificationPreference[2] ? 'on' : 'off');
    }
  }, [notificationPreference, setValue]);

  const onSubmit = async (data: NotificationSettingsForm) => {
    try {
      await updateNotificationPreference({
        promoEmails: data.promotional === 'on',
        personalUpdates: data.personalized === 'on',
        restaurantUpdates: data.restaurant === 'on',
        accountPrivacy: false,
      });
      toastNotification(
        'Notification preference updated successfully',
        'success'
      );
    } catch (error) {
      console.log(error);
      toastNotification('Failed to update notification preference', 'error');
    }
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

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Notification Sections */}
        {[
          {
            title: 'Promotional Offers & Event Invitations',
            name: 'promotional' as const,
          },
          {
            title: 'Personalised Recommendations & Updates',
            name: 'personalized' as const,
          },
          {
            title: 'Restaurant Updates',
            name: 'restaurant' as const,
          },
        ].map((section) => (
          <div className="mb-12" key={section.name}>
            <h2 className="text-base font-semibold mb-4">{section.title}</h2>

            <div className="flex items-center mb-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="on"
                  {...register(section.name)}
                  className="mr-2"
                />
                On
              </label>
            </div>

            <div className="flex items-center mb-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="off"
                  {...register(section.name)}
                  className="mr-2"
                />
                Off
              </label>
            </div>
            {errors[section.name] && (
              <p className="text-sm text-red-500 mt-1">
                {errors[section.name]?.message}
              </p>
            )}
            <p className="text-sm text-gray-500 mt-2">
              Editing your links is only available on mobile. Visit the kulaa
              app and edit your profile to change the websites in your bio.
            </p>
          </div>
        ))}

        <button
          disabled={isPending}
          type="submit"
          className={`px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 ${
            isPending ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isPending ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </SettingsPageLayout>
  );
}

export default EmailNotificationSettings;
