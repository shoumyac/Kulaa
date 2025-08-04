import SettingsPageLayout from '@/components/settings/SettingsPageLayout';
import { useGetProfile, useGetProfileByUserId } from '@/data/use-user';
import { useGetFile } from '@/data/use-get-file';
import DeleteConfirmationModal from '@/components/Modals/DeleteConfirmationModal';
import accountIcon from '@/assets/account.png';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import { toastNotification } from '@/lib/utils';
import useAuthStore from '@/stores/use-auth-store';

const profileSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    username: z.string().min(3, 'Username must be at least 3 characters'),
    bio: z.string().max(150, 'Bio cannot exceed 150 characters').optional(),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .optional()
      .or(z.literal(''))
      .transform((e) => (e === '' ? undefined : e)),
    confirmPassword: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .optional()
      .or(z.literal(''))
      .transform((e) => (e === '' ? undefined : e)),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type ProfileFormData = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const { user } = useAuthStore();
  const { data: profile } = useGetProfileByUserId(user?.userId);
  const { data: profileData, isLoading: isProfileLoading } = useGetProfile();

  const { data: downloadFile } = useGetFile(profile?.profileImage || '');
  const profileImage = downloadFile
    ? URL.createObjectURL(downloadFile)
    : accountIcon;
  const maxBioLength = 150;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  const bio = watch('bio') || '';

  useEffect(() => {
    if (profileData) {
      setValue('name', `${profileData.firstName} ${profileData.lastName}`);
      setValue('username', profileData.userName || '');
      setValue('bio', profile?.bio || '');
    }
  }, [profileData, profile, setValue]);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || !event.target.files[0]) return;
    const file = event.target.files[0];

    setSelectedFile(file);
  };

  const onSubmit = async (data: ProfileFormData) => {
    // As requested, do not call API. Just log data and show notification.
    console.log('Form data:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate async operation
    toastNotification('Profile updated successfully!', 'success');
    return Promise.resolve();

    // try {
    //   const email = data.email === profileData?.email ? undefined : data.email;
    //   const phoneNumber =
    //     data.phone === profileData?.phoneNumber ? undefined : data.phone;
    //   const username =
    //     data.username === profileData?.username ? undefined : data.username;
    //   const firstName =
    //     data.firstName === profileData?.firstName ? undefined : data.firstName;
    //   const lastName =
    //     data.lastName === profileData?.lastName ? undefined : data.lastName;

    //   let responseImage: string | undefined = undefined;

    //   if (selectedFile) {
    //     const response = await uploadImage({
    //       userId: profileData?.id || '',
    //       file: selectedFile,
    //     });
    //     responseImage = response.data;
    //   }

    //   await updateUser({
    //     id: profileData?.id || '',
    //     email,
    //     phoneNumber,
    //     username,
    //     firstName,
    //     lastName,
    //   });

    //   await updateProfile({
    //     id: profile?.id || '',
    //     userId: profile?.userId || '',
    //     bio: data.bio,
    //     profileImage: responseImage,
    //   });

    //   toastNotification('Profile updated successfully', 'success');
    // } catch (error) {
    //   console.error(error);
    //   toastNotification('Failed to update profile', 'error');
    // }
  };

  const isLoading = isProfileLoading;

  return (
    <SettingsPageLayout activeTab="edit-profile">
      <div className="bg-white rounded-2xl h-[70vh]">
        {/* Header with Profile Image */}
        <div className="text-center ">
          <div className="inline-block">
            <div className="relative">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-black flex items-center justify-center overflow-hidden group">
                <img
                  src={
                    selectedFile
                      ? URL.createObjectURL(selectedFile)
                      : profileImage
                  }
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <input
              type="file"
              accept="image/*"
              id="profile-image-input"
              disabled={isProfileLoading}
              className="hidden"
              onChange={handleImageUpload}
            />
            <label
              htmlFor="profile-image-input"
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 px-3 py-1 rounded-md transition-colors duration-200 text-sm cursor-pointer font-semibold"
            >
              Edit picture
            </label>
          </div>
        </div>

        {/* Form Content */}
        <div className="px-8 py-8 h-full">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto max-w-2xl h-full"
          >
            <div className="flex flex-col h-full justify-between">
              <div className="space-y-8">
                {/* Name Field */}
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <label
                    htmlFor="name"
                    className="w-full sm:w-1/4 text-sm font-semibold text-gray-700 mb-2 sm:mb-0"
                  >
                    Name
                  </label>
                  <div className="w-full sm:w-1/2">
                    <input
                      id="name"
                      type="text"
                      disabled={isProfileLoading}
                      {...register('name')}
                      className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Username Field */}
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <label
                    htmlFor="username"
                    className="w-full sm:w-1/4 text-sm font-semibold text-gray-700 mb-2 sm:mb-0"
                  >
                    Username
                  </label>
                  <div className="w-full sm:w-1/2">
                    <input
                      id="username"
                      type="text"
                      disabled={isProfileLoading}
                      {...register('username')}
                      className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
                    />
                    {errors.username && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.username.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bio Field */}
                <div className="flex flex-col sm:flex-row sm:items-start">
                  <label
                    htmlFor="bio"
                    className="w-full sm:w-1/4 text-sm font-semibold text-gray-700 mb-2 sm:mb-0 sm:pt-3"
                  >
                    Bio
                  </label>
                  <div className="w-full sm:w-1/2 relative">
                    <textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      disabled={isProfileLoading}
                      {...register('bio')}
                      maxLength={maxBioLength}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none"
                    />
                    <div className="text-xs text-gray-400 bg-white px-1 mt-1">
                      {bio.length} / {maxBioLength}
                    </div>
                    {errors.bio && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.bio.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Password Reset Field */}
                <div className="flex flex-col sm:flex-row sm:items-start">
                  <label
                    htmlFor="password"
                    className="w-full sm:w-1/4 text-sm font-semibold text-gray-700 mb-2 sm:mb-0 sm:pt-3"
                  >
                    Password Reset
                  </label>
                  <div className="w-full sm:w-1/2 space-y-4">
                    <input
                      id="password"
                      type="password"
                      placeholder="New Password"
                      disabled={isProfileLoading}
                      {...register('password')}
                      className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
                    />
                    <input
                      id="confirmPassword"
                      type="password"
                      placeholder="Re-Type Password"
                      disabled={isProfileLoading}
                      {...register('confirmPassword')}
                      className="w-full h-11 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
                    />
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col justify-end items-center pt-6">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`bg-purple-600 hover:bg-purple-700 text-white px-10 py-3 rounded-2xl font-semibold duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? 'Updating...' : 'Update'}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className=" text-gray-500 mt-8 font-extralight cursor-pointer"
                >
                  Delete my account
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onSuspend={() => {
          console.log('Account suspension requested.');
          setDeleteModalOpen(false);
        }}
        onDelete={() => {
          console.log('Account deletion requested.');
          setDeleteModalOpen(false);
        }}
      />
    </SettingsPageLayout>
  );
}
