'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import kulaaLogo from '@/assets/kulaa-logo.png';
import accountIcon from '@/assets/account.png';
import { GrSearch, GrNotification } from 'react-icons/gr';
import { CgCalendarDates } from 'react-icons/cg';
import { TbReceipt } from 'react-icons/tb';
import { FiMessageCircle } from 'react-icons/fi';
import { IoSettingsOutline, IoMenu, IoClose } from 'react-icons/io5';
import IconHome from '@/assets/icons/IconHome';
import IconOffer from '@/assets/icons/IconOffer';
import { useGetProfileByUserId } from '@/data/use-user';
import { useGetFile } from '@/data/use-get-file';
import useAuthStore from '@/stores/use-auth-store';
import { LogOut } from 'lucide-react';
import useModalsStore from '@/stores/use-modals.store';

// Sidebar Container with Transparent Scrollbar
const SidebarContainer = styled.div`
  overflow: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.2);
  }
`;

function SocialSidebar({ openPostModal }: { openPostModal: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const path = usePathname();

  const { user, isAuthUser } = useAuthStore();
  const { openLoginPromptModal } = useModalsStore();

  const { data: profileData } = useGetProfileByUserId(user?.userId);
  const { data: profilePicture } = useGetFile(profileData?.profileImage || '');

  let profileImage = profilePicture
    ? URL.createObjectURL(profilePicture)
    : accountIcon;

  if (!isAuthUser) {
    profileImage = accountIcon;
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Sidebar Button */}
      <button
        className="absolute top-4 left-4 text-2xl md:hidden z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <IoClose /> : <IoMenu />}
      </button>

      {/* Sidebar Content */}
      <SidebarContainer
        className={`fixed top-0 left-0 h-full w-80 bg-white transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform md:static md:translate-x-0 flex flex-col`}
      >
        {/* Logo */}
        <header className="flex justify-center items-center py-6">
          <Link href="/home">
            <img
              className="h-12 mx-auto cursor-pointer"
              src="/kulaa-logo.png"
              alt="Kulaa Logo"
            />
          </Link>
        </header>

        {/* Menu */}
        <nav className="flex-grow pl-8 space-y-4 font-manrope">
          <ul className="space-y-3">
            <Link
              href="/home"
              className={`ml-1 flex items-center space-x-2 hover:bg-gray-100 p-1 cursor-pointer text-gray-700 hover:text-purple-600 ${
                path === '/home' ? 'border-r-2 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center space-x-2 w-[30%]">
                <IconHome
                  color={path === '/home' ? '#8039DD' : '#4C535F'}
                  size={15}
                />
                <p
                  className={`pl-1 text-right w-[60%] ${
                    path === '/home' ? 'font-bold text-purple-600' : ''
                  }`}
                >
                  Home
                </p>
              </div>
            </Link>

            <Link
              href="/search"
              className={`ml-1 flex items-center space-x-2 hover:bg-gray-100 p-1 cursor-pointer text-gray-700 hover:text-purple-600 ${
                path === '/search' ? 'border-r-2 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center space-x-2 w-[30%]">
                <GrSearch
                  size={15}
                  color={path === '/search' ? '#8039DD' : '#4C535F'}
                />
                <p
                  className={`pl-1 text-right w-[60%] ${
                    path === '/search' ? 'font-bold text-purple-600' : ''
                  }`}
                >
                  Search
                </p>
              </div>
            </Link>

            <Link
              href="/offers"
              className={`ml-1 flex items-center space-x-2 hover:bg-gray-100 p-1 cursor-pointer text-gray-700 hover:text-purple-600 ${
                path === '/offers' ? 'border-r-2 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center space-x-2 w-[30%]">
                <IconOffer
                  color={path === '/offers' ? '#8039DD' : '#4C535F'}
                  size={15}
                />
                <p
                  className={`pl-1 text-right w-[60%] ${
                    path === '/offers' ? 'font-bold text-purple-600' : ''
                  }`}
                >
                  Offers
                </p>
              </div>
            </Link>

            <div className="ml-1 flex items-center space-x-2 p-1 cursor-not-allowed text-gray-400">
              <div className="flex items-center space-x-2 w-[30%]">
                <CgCalendarDates size={15} />
                <p className="pl-1 text-right w-[60%]">
                  Book
                  <span className="text-xs text-gray-400 ml-1">(coming soon)</span>
                </p>
              </div>
            </div>

            <div className="ml-1 flex items-center space-x-2 p-1 cursor-not-allowed text-gray-400">
              <div className="flex items-center space-x-2 w-[30%]">
                <TbReceipt size={15} />
                <p className="pl-1 text-right w-[60%]">
                  Order
                  <span className="text-xs text-gray-400 ml-1">(coming soon)</span>
                </p>
              </div>
            </div>

            <div className="ml-1 flex items-center space-x-2 p-1 cursor-not-allowed text-gray-400">
              <div className="flex items-center space-x-2 w-[30%]">
                <FiMessageCircle size={15} />
                <p className="pl-1 text-right w-[60%]">
                  Messages
                  <span className="text-xs text-gray-400 ml-1">(coming soon)</span>
                </p>
              </div>
            </div>

            <Link
              href="/notifications"
              className={`ml-1 flex items-center space-x-2 hover:bg-gray-100 p-1 cursor-pointer text-gray-700 hover:text-purple-600 ${
                path === '/notifications' ? 'border-r-2 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center space-x-2 w-[30%]">
                <GrNotification
                  size={15}
                  color={path === '/notifications' ? '#8039DD' : '#4C535F'}
                />
                <p
                  className={`pl-1 text-right w-[60%] ${
                    path === '/notifications' ? 'font-bold text-purple-600' : ''
                  }`}
                >
                  Notifications
                </p>
              </div>
            </Link>

            <Link
              href="/profile"
              className={`ml-1 flex items-center space-x-2 hover:bg-gray-100 p-1 cursor-pointer text-gray-700 hover:text-purple-600 ${
                path === '/profile' ? 'border-r-2 border-purple-600' : ''
              }`}
            >
              <div className="flex items-center space-x-2 w-[30%]">
                <IoSettingsOutline
                  size={15}
                  color={path === '/profile' ? '#8039DD' : '#4C535F'}
                />
                <p
                  className={`pl-1 text-right w-[60%] ${
                    path === '/profile' ? 'font-bold text-purple-600' : ''
                  }`}
                >
                  Profile
                </p>
              </div>
            </Link>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="p-8 space-y-4">
          <button
            onClick={isAuthUser ? openPostModal : openLoginPromptModal}
            className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Post a Review
          </button>
          
          {!isAuthUser && (
            <Link href="/sign-in-users">
              <button className="w-full border border-purple-600 text-purple-600 py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors">
                Log In
              </button>
            </Link>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 text-xs text-gray-500 space-y-2 mt-auto">
          <div className="flex flex-wrap gap-2">
            <Link href="/about" className="hover:text-purple-600">About</Link>
            <Link href="/jobs" className="hover:text-purple-600">Jobs</Link>
            <Link href="/contact" className="hover:text-purple-600">Contact</Link>
            <Link href="/locations" className="hover:text-purple-600">Locations</Link>
            <Link href="/popular" className="hover:text-purple-600">Popular</Link>
            <Link href="/terms" className="hover:text-purple-600">Terms</Link>
            <Link href="/privacy" className="hover:text-purple-600">Privacy</Link>
            <Link href="/cookies" className="hover:text-purple-600">Cookies</Link>
          </div>
          <p>© 2025 Kulaa Global Limited.</p>
        </div>
      </SidebarContainer>
    </div>
  );
}

export default SocialSidebar;
