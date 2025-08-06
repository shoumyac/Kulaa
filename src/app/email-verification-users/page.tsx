'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import useAuthStore from '@/stores/use-auth-store';
import { toastNotification } from '@/lib/utils';
import { useSignup, useLogin } from '@/data/use-auth';
import { isAxiosError } from 'axios';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import PhoneInput from '@/components/ui/PhoneInput';
import { CountryCode, countryCodes } from '@/data/countryCodes';
import { formatPhoneWithCountryCode } from '@/utils/phoneUtils';
import useModalsStore from '@/stores/use-modals.store';
import { getUserCountry } from '@/utils/geolocation';
import { Input } from '@/components/ui/input';
import Button from '@/components/ui/Button';

const signupSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  phoneNumber: z.string().min(1, { message: 'Phone number is required' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});

type SignupFormInputs = z.infer<typeof signupSchema>;

const SignUpForm = ({ email, username }: { email: string; username: string }) => {
  const router = useRouter();
  const { mutateAsync: signup, isPending: signupPending } = useSignup();
  const { mutateAsync: loginMutation, isPending: loginPending } = useLogin();
  const { login } = useAuthStore();
  const { closeLoginPromptModal } = useModalsStore();

  const [showPassword, setShowPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | null>(
    null
  );
  const [isLoadingCountry, setIsLoadingCountry] = useState(true);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormInputs>({
    resolver: zodResolver(signupSchema),
  });

  // Detect user's country based on their IP address
  useEffect(() => {
    const detectCountry = async () => {
      try {
        setIsLoadingCountry(true);
        const geoData = await getUserCountry();
        console.log('GeoData:', geoData);
        if (geoData.countryCode) {
          // Find the matching country code in the countryCodes array
          const foundCountry = countryCodes.find(
            (country: CountryCode) => country.code === geoData.countryCode
          );
          if (foundCountry) {
            setSelectedCountry(foundCountry);
          }
        }
      } catch (error) {
        console.error('Error detecting country:', error);
      } finally {
        setIsLoadingCountry(false);
      }
    };

    detectCountry();
  }, []);

  const onSubmit = async (data: SignupFormInputs) => {
    try {
      // Format phone number with country code if selectedCountry is available
      const formattedPhoneNumber = selectedCountry
        ? formatPhoneWithCountryCode(data.phoneNumber, selectedCountry)
        : data.phoneNumber;

      await signup({
        ...data,
        phoneNumber: formattedPhoneNumber,
        email,
        username,
        registrationMethod: 'email',
        admin: false,
      });

      const { userId, token } = await loginMutation({
        emailOrPhoneNumber: email,
        password: data.password,
      });

      login({
        emailOrPhoneNumber: email,
        password: data.password,
        token,
        userId,
        username,
        rememberMe: false,
      });

      // TODO: Remove this after zustand is implemented well
      localStorage.removeItem('token');
      localStorage.setItem('userId', userId);
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);
      closeLoginPromptModal();
              router.push('/');
    } catch (error: unknown) {
      let errorMessage = 'Failed to create account.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to create account.';
      }
      toastNotification(errorMessage, 'error');
    }
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          Complete your profile
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Welcome! Please complete your profile to get started.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  First Name
                </label>
                <div className="mt-2">
                  <Input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    {...register('firstName')}
                    className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                      errors.firstName ? 'ring-red-500' : ''
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Last Name
                </label>
                <div className="mt-2">
                  <Input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    {...register('lastName')}
                    className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                      errors.lastName ? 'ring-red-500' : ''
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                Phone Number
              </label>
              <div className="mt-2">
                <PhoneInput
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  isLoadingCountry={isLoadingCountry}
                  {...register('phoneNumber')}
                  className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                    errors.phoneNumber ? 'ring-red-500' : ''
                  }`}
                />
                {errors.phoneNumber && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                Password
              </label>
              <div className="mt-2 relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...register('password')}
                  className={`block w-full rounded-md border-0 py-1.5 pr-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                    errors.password ? 'ring-red-500' : ''
                  }`}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center pr-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={signupPending || loginPending}
                className="flex w-full justify-center rounded-md bg-purpleKulaa px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-purpleKulaa/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purpleKulaa"
              >
                {signupPending || loginPending ? 'Creating account...' : 'Create account'}
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Already have an account?
                </span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/sign-in-users"
                className="font-medium text-purpleKulaa hover:text-purpleKulaa/80"
              >
                Sign in instead
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function EmailVerificationPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const username = searchParams.get('username') || '';

  if (!email || !username) {
    return (
      <div className="flex min-h-screen flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Invalid verification link
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            The verification link is invalid or has expired.
          </p>
          <div className="mt-6 text-center">
            <Link
              href="/sign-in-users"
              className="font-medium text-purpleKulaa hover:text-purpleKulaa/80"
            >
              Go back to sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <SignUpForm email={email} username={username} />;
} 