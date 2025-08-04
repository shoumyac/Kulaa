/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useCallback } from 'react';
import SocialPost from '@/components/SocialHome/SocialPost';
import SuggestedFriends from '@/components/SocialHome/SuggestedFriends';
import { filterPostsByRating } from '@/components/SocialHome/socialHomeService';
import { api } from '@/config/api';

type RenderItem = Post | { isFriendSuggestion: true };

interface PostListByRatingProps {
  searchKeyword: string;
  minRating: number;
  maxRating: number;
}

interface BookmarkData {
  bookmark_id: string;
  post_ids: string[];
}

const PostListByRating: React.FC<PostListByRatingProps> = ({
  searchKeyword,
  minRating,
  maxRating,
}) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [displayedItems, setDisplayedItems] = useState<RenderItem[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1); // Track current page
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0); // Progress bar value (0-100)
  const [, setBookmarkData] = useState<BookmarkData | null>(null);

  const INITIAL_PAGE_SIZE = 5; // Number of posts to load initially
  const POSTS_PER_BATCH = 15; // Total posts per "Load More"
  const PAGE_SIZE = 5; // Posts per API call

  /**
   * Simulate a fake progress bar while loading data.
   */
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isLoading) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev < 90) return prev + 10;
          return prev;
        });
      }, 200);
    } else {
      if (!error && progress > 0 && progress < 100) {
        setTimeout(() => setProgress(0), 200);
      } else if (error) {
        setProgress(100);
        setTimeout(() => {}, 200);
      }
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isLoading, error, progress]);

  /**
   * Initial load of posts based on search keyword and rating range.
   */
  useEffect(() => {
    if (!searchKeyword) return; // Avoid fetching without a keyword

    setPosts([]);
    setDisplayedItems([]);
    setCurrentPage(1);
    setIsLoading(true);
    setError(null);

    const loadInitialPosts = async () => {
      try {
        const initialPosts = await filterPostsByRating(
          searchKeyword,
          minRating,
          maxRating,
          1,
          INITIAL_PAGE_SIZE
        );
        console.log('Fetched Posts:', initialPosts);
        setPosts(initialPosts);
        setDisplayedItems([...initialPosts, { isFriendSuggestion: true }]);

        if (initialPosts.length < INITIAL_PAGE_SIZE) {
          setHasMore(false);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialPosts();
    fetchBookmarkData();

    console.log(
      'Keyword:',
      searchKeyword,
      'minRating:',
      minRating,
      'maxRating:',
      maxRating
    );
    console.log('Loading posts for new search...');
  }, [searchKeyword, minRating, maxRating]);

  useEffect(() => {
    console.log('Updated Displayed Items:', displayedItems);
  }, [displayedItems]);

  // fetch bookmarked data by user Id
  const fetchBookmarkData = async () => {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    if (!token || !userId) return;

    try {
      const res = await api.get(`/bookmarker/getBookMarksByUserId/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200 && res.data.data) {
        setBookmarkData(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch bookmarks:', error);
    }
  };
  /**
   * Load more posts filtered by rating and keyword.
   */
  const loadMorePostsAndFriends = useCallback(async () => {
    if (!hasMore || isLoading || !searchKeyword) return;

    setIsLoading(true);
    setError(null);
    setProgress(0);

    try {
      const newPosts: Post[] = [];
      for (let i = 0; i < POSTS_PER_BATCH / PAGE_SIZE; i++) {
        const page = currentPage + i + 1;
        const fetchedPosts = await filterPostsByRating(
          searchKeyword,
          minRating,
          maxRating,
          page,
          PAGE_SIZE
        );
        newPosts.push(...fetchedPosts);

        if (fetchedPosts.length < PAGE_SIZE) {
          setHasMore(false);
          break;
        }
      }

      setPosts((prev) => [...prev, ...newPosts]);
      setDisplayedItems((prev) => [
        ...prev,
        ...newPosts,
        { isFriendSuggestion: true },
      ]);
      console.log('Displayed Items:', displayedItems);
      setCurrentPage((prev) => prev + POSTS_PER_BATCH / PAGE_SIZE);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setProgress(100);
      setTimeout(() => setProgress(0), 200);
    }
  }, [
    currentPage,
    hasMore,
    isLoading,
    searchKeyword,
    minRating,
    maxRating,
    displayedItems,
  ]);

  return (
    <div className="p-4 space-y-6 relative">
      {/* Display progress bar */}
      {isLoading && (
        <div className="w-full h-1 bg-gray-200">
          <div
            className="h-full bg-purple-600 transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}

      {isLoading && posts.length === 0 && (
        <div className="text-center py-4">Loading posts...</div>
      )}

      {error && <div className="text-center py-4 text-red-500">{error}</div>}

      {!searchKeyword && !isLoading && !error && (
        <div className="text-center py-4 text-gray-500">
          Ready to explore? Type a keyword.
        </div>
      )}

      {!isLoading && !error && searchKeyword && posts.length === 0 && (
        <div className="text-center py-4">No posts available.</div>
      )}

      {!error &&
        displayedItems.map((item, index) => {
          console.log('Rendering item:', item, 'at index:', index);
          return 'isFriendSuggestion' in item ? (
            <SuggestedFriends key={`suggested-${index}`} />
          ) : (
            <SocialPost key={item.id} post={item} />
          );
        })}

      {isLoading && posts.length > 0 && (
        <div className="text-center py-2">
          <div className="w-full max-w-md mx-auto h-1 bg-gray-200 overflow-hidden">
            <div
              className="h-full bg-purple-600 transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div>Loading more posts...</div>
        </div>
      )}

      {!hasMore && !error && !isLoading && (
        <div className="text-center py-4">No more posts to load.</div>
      )}

      {searchKeyword && hasMore && !isLoading && !error && (
        <div className="flex justify-center items-center">
          <button
            className="w-1/3 py-2 mt-4 bg-purple-600 text-white rounded-md hover:bg-purple-700"
            onClick={loadMorePostsAndFriends}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default PostListByRating;
