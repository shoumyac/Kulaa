'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import useAuthStore from '@/stores/use-auth-store';
import { useLogin } from '@/data/use-auth';
import { isAxiosError } from 'axios';
import { toastNotification } from '@/lib/utils';
import useModalsStore from '@/stores/use-modals.store';

const loginSchema = z.object({
  emailOrPhoneNumber: z.string().min(1, 'Email or phone number is required'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface ILoginProps {
  isPopup?: boolean;
}

export default function Login({ isPopup }: ILoginProps) {
  const { user, login } = useAuthStore();
  const { closeLoginPromptModal } = useModalsStore();
  const { mutateAsync: loginMutation, isPending: loginPending } = useLogin();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  useEffect(() => {
    if (!user) return;

    if (user.token) {
      router.push('/home');
      return;
    }

    if (user.rememberMe) {
      const savedEmail = user.emailOrPhoneNumber;
      const password = user.password;
      if (savedEmail) {
        setValue('emailOrPhoneNumber', savedEmail);
      }
      if (password) {
        setValue('password', password);
      }
    }
  }, [user, setValue, router]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      const { userId, username, token } = await loginMutation(data);

      login({
        emailOrPhoneNumber: data.emailOrPhoneNumber,
        password: data.password,
        token,
        userId,
        username,
        rememberMe: data.rememberMe || false,
      });

      // TODO: Remove this after zustand is implemented well
      localStorage.removeItem('token');
      localStorage.setItem('userId', userId);
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);
      closeLoginPromptModal();
      router.push('/home');
    } catch (error: unknown) {
      let errorMessage = 'User or password is incorrect.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to login.';
      }
      toastNotification(errorMessage, 'error');
    }
  };

  return (
    <div
      className={
        isPopup
          ? 'flex h-full flex-1 flex-col justify-between px-4 py-12 sm:px-6 lg:px-8'
          : 'flex h-screen flex-1 flex-col justify-between px-4 py-12 sm:px-6 lg:px-8'
      }
    >
      <div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h1 className="text-center font-montserrat text-4xl font-bold text-gray-900">
            Login
          </h1>
          <p className="mt-8 font-poppins text-center text-sm text-black">
            Enter your details below
          </p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                {...register('emailOrPhoneNumber')}
                type="text"
                autoComplete="username"
                placeholder="Email"
                className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base placeholder-gray-400 focus:outline-none ${
                  errors.emailOrPhoneNumber
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-200 focus:border-purple-600'
                }`}
              />
              {errors.emailOrPhoneNumber && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.emailOrPhoneNumber.message}
                </p>
              )}
            </div>

            <div>
              <input
                {...register('password')}
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base placeholder-gray-400 focus:outline-none ${
                  errors.password
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-200 focus:border-purple-600'
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm font-bold text-gray-900">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="h-4 w-4 appearance-none rounded-full border-2 border-gray-300 bg-gray-100 focus:ring-purple-600 checked:bg-purple-600 checked:border-purple-600"
                />
                <span className="ml-2 font-poppins">Remember me</span>
              </label>
              <div className="text-sm">
                <a
                  href="#"
                  className="font-poppins text-purple-600 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loginPending}
                className={`w-full p-4 text-white border-none rounded-3xl  text-base cursor-pointer mt-5 mb-7 ${'bg-purple-600 hover:bg-purple-500'} ${
                  loginPending ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loginPending ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center font-poppins text-sm text-gray-500">
            Don't have an account?{' '}
            <Link
              href="/email-verification-users"
              className="font-semibold text-purple-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
      <div className="text-center space-y-2 text-xs text-gray-400 mt-20 font-poppins">
        <p>
          By continuing you agree to Kulaa's{' '}
          <span className="text-black font-medium hover:underline cursor-pointer">
            <Link
              href="/settings/about/legal/terms"
              onClick={closeLoginPromptModal}
            >
              Terms of Service
            </Link>
          </span>{' '}
          &{' '}
          <span className="text-black font-medium hover:underline cursor-pointer">
            <Link
              href="/settings/about/legal/privacy"
              onClick={closeLoginPromptModal}
            >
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
}
