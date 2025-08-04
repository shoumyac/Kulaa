'use client';

import { ReactNode, useState } from 'react';
import { usePathname } from 'next/navigation';
import SocialSidebar from '@/components/SocialHome/SocialSidebar';
import HeaderFloating from '@/components/HeaderFloating/HeaderFloating';
import LoginPromptModal from '@/components/SocialHome/LoginPromptModal';
import useModalsStore from '@/stores/use-modals.store';
import useAuthStore from '@/stores/use-auth-store';
import Footer from '@/components/footer/Footer';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const { isAuthUser } = useAuthStore();
  const { isLoginPromptModalOpen, closeLoginPromptModal } = useModalsStore();
  const [isPostModalOpen, setPostModalOpen] = useState(false);

  const openPostModal = () => setPostModalOpen(true);
  const closePostModal = () => setPostModalOpen(false);
  
  // Don't show footer on home page
  const isHomePage = pathname === '/home';

  return (
    <div className="w-full h-screen flex">
      {/* Profile float right top */}
      {isAuthUser && <HeaderFloating />}

      {/* Social Sidebar - Sticky */}
      <div className="flex-shrink-0">
        <SocialSidebar openPostModal={openPostModal} />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <main className="py-8 px-4">
          {children}
        </main>
        
        {/* Footer - only show on non-home pages */}
        {!isHomePage && (
          <div className="px-4 pb-8">
            <Footer />
          </div>
        )}
      </div>

      {/* Login Prompt Modal */}
      {isLoginPromptModalOpen && (
        <LoginPromptModal onClose={closeLoginPromptModal} />
      )}
    </div>
  );
} 