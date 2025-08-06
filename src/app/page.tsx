'use client';

import SocialPostList from '@/components/SocialHome/SocialPostList';
import HomeLayout from './layout-home';

export default function HomePage() {
  return (
    <HomeLayout>
      <SocialPostList />
    </HomeLayout>
  );
}
