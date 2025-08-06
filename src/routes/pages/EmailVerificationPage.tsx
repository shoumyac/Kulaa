'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/stores/use-auth-store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSendEmail } from '@/data/use-auth';
import { toastNotification } from '@/lib/utils';
import { isAxiosError } from 'axios';
import Footer from '@/components/footer/Footer';

const emailVerificationSchema = z.object({
  username: z
    .string()
    .min(3, { message: 'Username must be at least 3 characters long' })
    .refine((value) => !value.includes(' '), {
      message: 'Username cannot contain spaces',
    }),
  email: z.string().email({ message: 'Invalid email address' }),
});

type EmailVerificationFormValues = z.infer<typeof emailVerificationSchema>;

export interface IParamsState {
  username: string;
  email: string;
}

function EmailVerificationPage() {
  const { mutateAsync: sendEmail, isPending } = useSendEmail();

  const { user } = useAuthStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailVerificationFormValues>({
    resolver: zodResolver(emailVerificationSchema),
  });

  useEffect(() => {
    if (user?.token) {
              router.push('/');
    }
  }, [user, router]);

  const handleSendEmail = async (data: EmailVerificationFormValues) => {
    try {
      await sendEmail({
        email: data.email,
      });
      router.push(`/verification?username=${encodeURIComponent(data.username)}&email=${encodeURIComponent(data.email)}`);
    } catch (error) {
      let errorMessage = 'An unexpected error occurred.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to send email.';
      }
      console.error('Error sending email:', errorMessage);
      toastNotification(errorMessage, 'error');
    }
  };

  return (
    <div className="flex h-screen flex-1 flex-col justify-between px-4 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h1 className="text-4xl font-bold mb-2 text-black font-montserrat">
          Signup
        </h1>
        <p className="mt-8 font-poppins text-sm text-gray-500 mb-5">
          Enter your details below
        </p>
        <form
          className="mt-10 space-y-6"
          onSubmit={handleSubmit(handleSendEmail)}
        >
          <div className="w-full">
            <input
              type="text"
              placeholder="Username"
              {...register('username')}
              className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base text-gray-800 placeholder-gray-400 focus:outline-none ${
                errors.username
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-purple-600'
              }`}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mb-2 ml-2 text-left">
                {errors.username.message}
              </p>
            )}
          </div>
          <div className="mt-2">
            <input
              type="email"
              placeholder="Email"
              {...register('email')}
              className={`w-full p-4 mb-1 border-2 rounded-2xl bg-white text-base text-gray-800 placeholder-gray-400 focus:outline-none ${
                errors.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-purple-600'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mb-2 ml-2 text-left">
                {errors.email.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isPending}
            className={`w-full p-4 text-white border-none rounded-3xl text-base cursor-pointer mt-5 mb-7 bg-purple-600 hover:bg-purple-500 ${
              isPending ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isPending ? 'Sending...' : 'Continue'}
          </button>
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
      <Footer />
    </div>
  );
}

export default EmailVerificationPage;
