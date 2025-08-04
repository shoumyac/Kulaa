import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';
import {
  useGetAccountPrivacy,
  useUpdateAccountPrivacy,
} from '@/data/use-settings';
import { toastNotification } from '@/lib/utils';

const privacySchema = z.object({
  isPrivate: z.boolean(),
});

type PrivacyForm = z.infer<typeof privacySchema>;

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

const PrivacyAndSecurity = () => {
  const { data: accountPrivacy } = useGetAccountPrivacy();
  const { mutateAsync: updateAccountPrivacy, isPending } =
    useUpdateAccountPrivacy();

  console.log(accountPrivacy);

  const { register, setValue } = useForm<PrivacyForm>({
    resolver: zodResolver(privacySchema),
    defaultValues: {
      isPrivate: false,
    },
  });

  const onSubmit = async (data: PrivacyForm) => {
    try {
      await updateAccountPrivacy({
        accountPrivacy: data.isPrivate,
      });
      toastNotification('Account privacy updated successfully', 'success');
    } catch (error) {
      console.log(error);
      toastNotification('Failed to update account privacy', 'error');
    }
  };

  return (
    <SettingsPageLayout activeTab="privacy-security">
      <div className="w-full">
        <h1 className="text-2xl font-medium text-center mb-16">Privacy</h1>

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

          <div className="flex justify-end items-center">
            <label className="inline-flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  {...register('isPrivate')}
                  disabled={isPending}
                  onChange={(e) => {
                    setValue('isPrivate', e.target.checked);
                    onSubmit({
                      isPrivate: e.target.checked,
                    });
                  }}
                />
                <div className="w-14 h-7 bg-gray-200 rounded-full peer peer-checked:bg-[#7C3AED]"></div>
                <div className="absolute w-5 h-5 bg-white rounded-full left-1 top-1 peer-checked:left-8 transition-all"></div>
              </div>
            </label>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-medium mb-6">Blocked List</h2>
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
                  onClick={() => {}}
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
