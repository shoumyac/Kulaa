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
import { Input } from '@/components/ui/input';
import Button from '@/components/ui/Button';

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
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link
              href="/email-verification-users"
              className="font-medium text-purpleKulaa hover:text-purpleKulaa/80"
            >
              create a new account
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label
                  htmlFor="emailOrPhoneNumber"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Email or Phone Number
                </label>
                <div className="mt-2">
                  <Input
                    id="emailOrPhoneNumber"
                    type="text"
                    autoComplete="email"
                    {...register('emailOrPhoneNumber')}
                    className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                      errors.emailOrPhoneNumber ? 'ring-red-500' : ''
                    }`}
                  />
                  {errors.emailOrPhoneNumber && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.emailOrPhoneNumber.message}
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
                <div className="mt-2">
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    {...register('password')}
                    className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-purpleKulaa sm:text-sm sm:leading-6 ${
                      errors.password ? 'ring-red-500' : ''
                    }`}
                  />
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.password.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="rememberMe"
                    type="checkbox"
                    {...register('rememberMe')}
                    className="h-4 w-4 text-purpleKulaa focus:ring-purpleKulaa border-gray-300 rounded"
                  />
                  <label
                    htmlFor="rememberMe"
                    className="ml-2 block text-sm text-gray-900"
                  >
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <Link
                    href="/forgot-password"
                    className="font-medium text-purpleKulaa hover:text-purpleKulaa/80"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </div>

              <div>
                <Button
                  type="submit"
                  disabled={loginPending}
                  className="flex w-full justify-center rounded-md bg-purpleKulaa px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-purpleKulaa/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purpleKulaa"
                >
                  {loginPending ? 'Signing in...' : 'Sign in'}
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
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  className="inline-flex w-full justify-center rounded-md bg-white px-4 py-2 text-gray-500 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0"
                >
                  <span className="sr-only">Sign in with Google</span>
                  Google
                </Button>

                <Button
                  type="button"
                  className="inline-flex w-full justify-center rounded-md bg-white px-4 py-2 text-gray-500 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0"
                >
                  <span className="sr-only">Sign in with Facebook</span>
                  Facebook
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 