'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import useAuthStore from '@/stores/use-auth-store';
import { useGetProfileByUserId } from '@/data/use-user';
import { useGetFile } from '@/data/use-get-file';
import accountIcon from '@/assets/account.png';

export default function HeaderFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const { user, logout } = useAuthStore();

  const isAuthenticated = !!user?.token;

  const { data: profileData } = useGetProfileByUserId(user?.userId);
  const { data: profilePicture } = useGetFile(profileData?.profileImage || '');

  const profileImage = profilePicture
    ? URL.createObjectURL(profilePicture)
    : null;

  const handleLogout = () => {
    // TODO: Remove this after zustand is implemented well
    localStorage.removeItem('token');
    localStorage.removeItem('userId');

    logout();
    router.push('/sign-in-users');
  };

  return (
    <div className="absolute top-4 right-10">
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button className={'flex flex-row items-center gap-x-2'}>
            <img
              src={
                isAuthenticated
                  ? profileImage
                    ? profileImage
                    : accountIcon
                  : accountIcon
              }
              alt="Account Icon"
              className="h-8 md:h-10 w-8 md:w-10 rounded-full"
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <div className="text-black hover:bg-gray-100 cursor-pointer">
            <DropdownMenuLabel>
              {' '}
              <div className="flex items-center space-x-2">
                {!isAuthenticated ? (
                  <>
                    <Link
                      href="/sign-in-users"
                      className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap"
                      onClick={() => setIsOpen(false)}
                    >
                      Log In
                    </Link>
                    <Link
                      href="/email-verification-users"
                      className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap"
                  >
                    Log Out
                  </button>
                )}
              </div>
            </DropdownMenuLabel>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
