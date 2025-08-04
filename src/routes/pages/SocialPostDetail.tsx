import SocialPost from '@/components/SocialHome/SocialPost';
import SocialPostShimmer from '@/components/SocialHome/SocialPostShimmer';
import { useGetUserPost } from '@/data/use-social';
import { useParams } from 'react-router-dom';

const SocialPostDetail: React.FC = () => {
  const { id: postID } = useParams<{ id: string }>();

  const { data: post, isLoading } = useGetUserPost(postID);

  return (
    <div className="flex h-screen">
      <main className="flex-1 px-8 overflow-auto">
        {isLoading || !post ? (
          <SocialPostShimmer />
        ) : (
          <SocialPost post={post} />
        )}
      </main>
    </div>
  );
};

export default SocialPostDetail;
