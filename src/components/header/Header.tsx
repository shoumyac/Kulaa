'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import kulaaLogo from '@/assets/kulaa-logo.png';
import { SlLocationPin } from 'react-icons/sl';
import dropDownLogo from '@/assets/chevron-down.svg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx';
import accountIcon from '@/assets/account.png';
import { useGetProfileByUserId } from '@/data/use-user';
import { useGetFile } from '@/data/use-get-file';
import useAuthStore from '@/stores/use-auth-store';
// interface HeaderProps {
//   openPostModal: () => void;
// }

// function Header({ openPostModal }: HeaderProps) {
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, user } = useAuthStore();
  const router = useRouter();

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
    <header className="w-full py-4 mt-4">
      <div className="w-full">
        <div className="grid grid-cols-2 gap-4">
          <div className="justify-self-start ml-16">
            <div className="flex items-center space-x-3 md:space-x-5 md:ml-0 flex-nowrap">
              <Link href="/" className="flex-shrink-0">
                <Image className="h-10 mr-30" src={kulaaLogo} alt="logo" />
              </Link>
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-xl md:text-2xl font-bold font-rubik mt-1 whitespace-nowrap">
                  kulaa
                </h1>
              </Link>

              <SlLocationPin className="md:text-2xl h-4 mt-1 flex-shrink-0" />
              <Image
                src={dropDownLogo}
                alt="chevron down"
                className="h-6 w-2 mt-1 flex-shrink-0"
                style={{
                  filter: 'grayscale(100%) brightness(0)',
                  marginLeft: '0px',
                }}
              />
              <p className="font-montserrat mt-1 whitespace-nowrap flex-shrink-0">
                London, Islington
              </p>
              <Link
                href="/"
                className="font-montserrat mt-1 ml-2 text-[#8039DD] hover:underline flex-shrink-0 whitespace-nowrap"
              >
                Change
              </Link>
            </div>
          </div>

          <div className="justify-self-end">
            {/* Navigation Links */}
            <div className="container hidden md:flex items-center justify-center space-x-4 lg:space-x-10">
              <Link
                href="/home"
                className="leading-none font-medium font-poppins whitespace-nowrap hover:text-purpleKulaa transition-colors"
              >
                Home
              </Link>
              <Link
                href="/landing"
                className="leading-none font-medium font-poppins whitespace-nowrap hover:text-purpleKulaa transition-colors"
              >
                Explore
              </Link>
              <Link
                href="/social"
                className="leading-none font-medium font-poppins whitespace-nowrap hover:text-purpleKulaa transition-colors"
              >
                Social
              </Link>
              <Link
                href="/search"
                className="leading-none font-medium font-poppins whitespace-nowrap hover:text-purpleKulaa transition-colors"
              >
                Search
              </Link>
              <Link
                href="/about"
                className="leading-none font-medium font-poppins whitespace-nowrap hover:text-purpleKulaa transition-colors"
              >
                About
              </Link>
              <Link
                href="/restaurant-signup"
                rel="noopener noreferrer"
                className="leading-none font-medium font-poppins whitespace-nowrap"
              >
                Claim My Restaurant
              </Link>

              <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
                <DropdownMenuTrigger asChild>
                  <button className={'flex flex-row items-center gap-x-2'}>
                    <Image
                      src={
                        isAuthenticated
                          ? profileImage
                            ? profileImage
                            : accountIcon
                          : accountIcon
                      }
                      alt="Account Icon"
                      className="h-8 md:h-10 w-8 md:w-10 rounded-full"
                      width={40}
                      height={40}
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
              {/* <div className="flex-shrink-0 ">
                <img
                  src={accountIcon}
                  alt="Account Icon"
                  className="h-8 md:h-10"
                />
              </div> */}

              {/* SignIn and SignUp */}
              {/* <div className="flex items-center space-x-2">
                {!isAuthenticated ? (
                  <>
                    <Link
                      to="/sign-in-users"
                      className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap"
                    >
                      Log In
                    </Link>
                    <Link
                      to="/email-verification-users"
                      className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap"
                    >
                      Sign Up
                    </Link>
                  </>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="text-sm px-4 py-2 bg-[#8039DD] text-white rounded-3xl hover:bg-[#6a2bbb] transition-colors duration-200 whitespace-nowrap "
                  >
                    Log Out
                  </button>
                )}
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
