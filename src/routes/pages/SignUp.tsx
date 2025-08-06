'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { IParamsState } from './EmailVerificationPage';
import useAuthStore from '@/stores/use-auth-store';
import { toastNotification } from '@/lib/utils';
import { useSignup, useLogin } from '@/data/use-auth';
import { isAxiosError } from 'axios';
import Footer from '@/components/footer/Footer';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import PhoneInput from '@/components/ui/PhoneInput';
import { CountryCode, countryCodes } from '@/data/countryCodes';
import { formatPhoneWithCountryCode } from '@/utils/phoneUtils';
import useModalsStore from '@/stores/use-modals.store';
import { getUserCountry } from '@/utils/geolocation';

const signupSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  phoneNumber: z.string().min(1, { message: 'Phone number is required' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});

type SignupFormInputs = z.infer<typeof signupSchema>;

const SignUpForm = ({ email, username }: IParamsState) => {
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
      let errorMessage = 'Failed to sign up.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to sign up.';
      }
      toastNotification(errorMessage, 'error');
    }
  };

  return (
    <div className="flex h-screen flex-1 flex-col justify-between px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h1 className="text-center font-montserrat text-4xl font-bold text-gray-900">
            Sign Up
          </h1>
          <p className="mt-8 font-poppins text-center text-sm text-black">
            Complete your profile
          </p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  {...register('firstName')}
                  type="text"
                  placeholder="First Name"
                  className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base placeholder-gray-400 focus:outline-none ${
                    errors.firstName
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-gray-200 focus:border-purple-600'
                  }`}
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  {...register('lastName')}
                  type="text"
                  placeholder="Last Name"
                  className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base placeholder-gray-400 focus:outline-none ${
                    errors.lastName
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-gray-200 focus:border-purple-600'
                  }`}
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <PhoneInput
                selectedCountry={selectedCountry}
                setSelectedCountry={setSelectedCountry}
                isLoadingCountry={isLoadingCountry}
                register={register}
                errors={errors}
              />
            </div>

            <div>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base placeholder-gray-400 focus:outline-none pr-12 ${
                    errors.password
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-gray-200 focus:border-purple-600'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={signupPending || loginPending}
                className={`w-full p-4 text-white border-none rounded-3xl text-base cursor-pointer mt-5 mb-7 bg-purple-600 hover:bg-purple-500 ${
                  signupPending || loginPending ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {signupPending || loginPending ? 'Creating account...' : 'Sign Up'}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center font-poppins text-sm text-gray-500">
            Already have an account?{' '}
            <Link
              href="/sign-in-users"
              className="font-semibold text-purple-600 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
      <div className="text-center space-y-2 text-xs text-gray-400 mt-20 font-poppins">
        <p>
          By continuing you agree to Kulaa's{' '}
          <span className="text-black font-medium hover:underline cursor-pointer">
            <Link href="/settings/about/legal/terms">
              Terms of Service
            </Link>
          </span>{' '}
          &{' '}
          <span className="text-black font-medium hover:underline cursor-pointer">
            <Link href="/settings/about/legal/privacy">
              Privacy Policy
            </Link>
          </span>
          .
        </p>
        <p>
          We may send you marketing emails about Kulaa products and services.
          You can unsubscribe at any time.
        </p>
      </div>
    </div>
  );
};

export default function Signup() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const username = searchParams.get('username') || '';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen flex-col justify-center py-12 sm:px-6 lg:px-8">
        <SignUpForm email={email} username={username} />
      </div>
      <Footer />
    </div>
  );
}
