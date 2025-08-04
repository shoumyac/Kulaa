import PhoneInput from 'react-phone-number-input';
import AsyncSelect from 'react-select/async';
import 'react-phone-number-input/style.css';
import { NationalityTag, nationalities } from '../../../data/nationalities';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useGetProfile, useUpdateInformation } from '@/data/use-user';
import useAuthStore from '@/stores/use-auth-store';
import { toastNotification } from '@/lib/utils';
import { useEffect } from 'react';

const personalInfoSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phone: z.string().optional(),
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
  nationalities: z.array(z.any()).optional(),
  gender: z.string(),
  birthday: z.string().optional(),
});

type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

const PersonalInfoForm = () => {
  const { mutateAsync: updateInformation, isPending } = useUpdateInformation();
  const { user } = useAuthStore();
  const { data: profileData, isLoading } = useGetProfile();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      gender: 'Prefer not to say',
    },
  });

  useEffect(() => {
    setValue('email', profileData?.email || '');
    setValue('phone', profileData?.phoneNumber || '');
    setValue('street', profileData?.address?.street || '');
    setValue('city', profileData?.address?.city || '');
    setValue('state', profileData?.address?.state || '');
    setValue('postalCode', profileData?.address?.postalCode || '');
    setValue('country', profileData?.address?.country || '');
    setValue(
      'nationalities',
      profileData?.nationality?.map((nat) => ({ name: nat })) || []
    );
    setValue('birthday', profileData?.birthday || '');
    setValue('gender', profileData?.gender || 'Prefer not to say');
  }, [profileData, setValue]);

  const onSubmit = async (data: PersonalInfoFormValues) => {
    if (!user) {
      return;
    }

    const email = data.email === profileData?.email ? undefined : data.email;
    const phoneNumber =
      data.phone === profileData?.phoneNumber ? undefined : data.phone;

    try {
      const response = await updateInformation({
        id: user.userId,
        email,
        phoneNumber,
        address: {
          street: data.street || '',
          city: data.city || '',
          state: data.state || '',
          postalCode: data.postalCode || '',
          country: data.country || '',
        },
        nationality: data.nationalities?.map((nationality) => nationality.name),
        gender: data.gender,
        birthday: data.birthday,
      });
      console.log('Update Information Response:', response);
      toastNotification('Information updated successfully', 'success');
    } catch (error) {
      console.error('Error updating information:', error);
      toastNotification('Error updating information', 'error');
    }
  };

  const loadNationalities = (
    inputValue: string,
    callback: (options: NationalityTag[]) => void
  ) => {
    setTimeout(() => {
      const filtered = nationalities.filter((nationality) =>
        nationality.name.toLowerCase().includes(inputValue.toLowerCase())
      );
      callback(filtered);
    }, 500);
  };

  return (
    <SettingsPageLayout activeTab="personal-info">
      <div className="w-full">
        <div className="mb-8">
          <h1 className="text-xl font-medium text-gray-700 mb-2">
            Personal information
          </h1>
          <p className="text-gray-500 text-sm">
            Provide your personal information. This won't be a part of your
            public profile.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center">
              <label
                htmlFor="email"
                className="w-1/3 text-gray-700 font-medium"
              >
                Email
              </label>
              <div className="w-2/3">
                <input
                  disabled={isLoading}
                  type="email"
                  id="email"
                  {...register('email')}
                  placeholder="Email"
                  className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-1 ${
                    errors.email
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-[#8A3FFC]'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Phone with Country Code */}
            <div className="flex items-center">
              <label
                htmlFor="phone"
                className="w-1/3 text-gray-700 font-medium"
              >
                Phone number
              </label>
              <div className="w-2/3">
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <div
                      className={`border rounded ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <PhoneInput
                        international
                        defaultCountry="GB"
                        disabled={isLoading}
                        className="!w-full p-2"
                        inputClassName="!w-full px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </div>
                  )}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Address Fields */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label
                  htmlFor="street"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Street
                </label>
                <input
                  type="text"
                  id="street"
                  disabled={isLoading}
                  {...register('street')}
                  placeholder="Street address"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="city"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  disabled={isLoading}
                  {...register('city')}
                  placeholder="City"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="state"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  disabled={isLoading}
                  {...register('state')}
                  placeholder="State/Province"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="postalCode"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Postal Code
                </label>
                <input
                  type="text"
                  id="postalCode"
                  disabled={isLoading}
                  {...register('postalCode')}
                  placeholder="Postal Code"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="country"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  disabled={isLoading}
                  {...register('country')}
                  placeholder="Country"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
            </div>

            {/* Nationality with Tags */}
            <div className="flex items-start">
              <label
                htmlFor="nationalities"
                className="w-1/3 text-gray-700 font-medium pt-2"
              >
                Nationality
              </label>
              <div className="w-2/3">
                <Controller
                  name="nationalities"
                  disabled={isLoading}
                  control={control}
                  render={({ field }) => (
                    <AsyncSelect
                      {...field}
                      isMulti
                      isClearable
                      isSearchable
                      loadOptions={loadNationalities}
                      defaultOptions
                      getOptionLabel={(option: NationalityTag) => option.name}
                      getOptionValue={(option: NationalityTag) => option.name}
                      placeholder="Type to search nationalities..."
                      className="react-select-container"
                      classNamePrefix="react-select"
                      styles={{
                        control: (base, state) => ({
                          ...base,
                          paddingBottom: '4px',
                          paddingTop: '4px',
                          borderColor: state.isFocused ? '#8A3FFC' : '#E5E7EB',
                          '&:hover': {
                            borderColor: '#8A3FFC',
                          },
                          boxShadow: state.isFocused
                            ? '0 0 0 1px #8A3FFC'
                            : 'none',
                        }),
                        multiValue: (base) => ({
                          ...base,
                          backgroundColor: 'rgba(138, 63, 252, 0.1)',
                        }),
                        multiValueLabel: (base) => ({
                          ...base,
                          color: '#8A3FFC',
                        }),
                        multiValueRemove: (base) => ({
                          ...base,
                          color: '#8A3FFC',
                          ':hover': {
                            backgroundColor: 'rgba(138, 63, 252, 0.2)',
                            color: '#9B51E0',
                          },
                        }),
                      }}
                    />
                  )}
                />
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center">
              <label
                htmlFor="gender"
                className="w-1/3 text-gray-700 font-medium"
              >
                Gender
              </label>
              <div className="relative w-2/3">
                <select
                  id="gender"
                  {...register('gender')}
                  disabled={isLoading}
                  className="appearance-none w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                >
                  <option>Prefer not to say</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Birthday */}
            <div className="flex items-center">
              <label
                htmlFor="birthday"
                className="w-1/3 text-gray-700 font-medium"
              >
                Birthday
              </label>
              <div className="w-2/3">
                <input
                  type="date"
                  id="birthday"
                  {...register('birthday')}
                  disabled={isLoading}
                  className={`w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]`}
                />
              </div>
            </div>
          </div>

          {/* Update Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              disabled={isPending}
              className={`bg-[#8A3FFC] hover:bg-[#9B51E0] text-white font-medium py-3 px-12 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8A3FFC] focus:ring-opacity-50 transition duration-200 ${
                isPending ? 'cursor-not-allowed opacity-50' : ''
              }`}
            >
              {isPending ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </SettingsPageLayout>
  );
};

export default PersonalInfoForm;
