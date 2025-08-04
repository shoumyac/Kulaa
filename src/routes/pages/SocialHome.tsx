import SocialPostList from '@/components/SocialHome/SocialPostList';

function SocialHome() {
  return (
    <div className="flex h-screen">
      <main className="flex-1 py-8 overflow-auto">
        <SocialPostList />
      </main>
    </div>
  );
}

export default SocialHome;
