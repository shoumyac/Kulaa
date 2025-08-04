import { api } from '@/config/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export interface ILikePostResponse {
  code: number;
  message: string;
  data: null;
}

export interface IWriteCommentResponse {
  code: number;
  message: string;
  data: string;
}

export interface IResponse {
  code: number;
  message: string;
  data: IPost[];
}

export interface IResponseGetPost {
  code: number;
  message: string;
  data: IPost;
}

export interface IResponseGetComments {
  code: number;
  message: string;
  data: IComment[];
}

export interface IComment {
  id: string;
  postId: string;
  content: string;
  userId: string;
  mentionedUserId: string | null;
  createdAt: string;
  updatedAt: string;
  beLikedBy: string[];
}

export interface IUserLimitedResponse {
  code: number;
  message: string;
  data: IUserLimited;
}

export interface IUserLimited {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
}

export interface IPost {
  id: string;
  authId: string;
  title: string;
  dishId: string;
  restaurantId: string | null;
  tags: string[];
  content: string;
  createdAt: string;
  updatedAt: string;
  images: string[] | null;
  negativeReview: string | null;
  positiveReview: string | null;
  videoURL: string | null;
  rating: number;
  beLikedBy: string[] | null;
}

interface IDeleteLikeRequest {
  userId: string;
  postId: string;
}

interface IAddDeleteBookmarkRequest {
  id: string;
  userId: string;
  postId: string;
  isBookmarked: boolean;
}

interface ILikePostRequest {
  userId: string;
  postId: string;
}

interface IWriteCommentRequest {
  userId: string;
  postId: string;
  content: string;
}

interface IBookmarkResponse {
  code: number;
  message: string;
  data: IBookmarkData;
}

interface IBookmarkData {
  bookmark_id: string;
  post_ids: string[];
}

interface ITotalBookMarkResponse {
  code: number;
  message: string;
  data: number;
}

export const useGetPosts = (page: number, pageSize: number) => {
  return useQuery<IPost[]>({
    queryKey: ['posts'],
    queryFn: async () => {
      const response = await api.get<IResponse>(
        `/posts/feed/${page}?pageSize=${pageSize}`
      );
      return response.data.data;
    },
  });
};

export const useGetUserLimited = (userId: string) => {
  return useQuery<IUserLimited>({
    queryKey: ['userLimited', userId],
    queryFn: async () => {
      const response = await api.get<IUserLimitedResponse>(
        `/users/limited/${userId}`
      );
      return response.data.data;
    },
  });
};

export const useGetUserPost = (id: string | undefined) => {
  return useQuery<IPost>({
    queryKey: ['userPost', id],
    queryFn: async () => {
      const response = await api.get<IResponseGetPost>(`/posts/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

export const useGetLikePost = (userId: string, postId: string) => {
  return useQuery({
    queryKey: ['likePost', userId, postId],
    queryFn: async () => {
      const response = await api.get(
        `/posts/like?userId=${userId}&postId=${postId}`
      );
      return response.data.data;
    },
  });
};

export const useDeleteLikePost = () => {
  // TODO: Change the unknown type to the actual type
  return useMutation<unknown, Error, IDeleteLikeRequest>({
    mutationFn: async (data: IDeleteLikeRequest) => {
      const response = await api.delete(
        `/posts/unlike?userId=${data.userId}&postId=${data.postId}`
      );
      return response.data.data;
    },
  });
};

export const useAddBookmarkPost = () => {
  // TODO: Change the unknown type to the actual type
  return useMutation<unknown, Error, IAddDeleteBookmarkRequest>({
    mutationFn: async (data: IAddDeleteBookmarkRequest) => {
      let endpoint = '/bookmarker/addPost';
      if (data.isBookmarked) {
        endpoint = '/bookmarker/deletePost';
      }

      const response = await api.post(endpoint, {
        id: data.id,
        userId: data.userId,
        postId: data.postId,
      });
      return response.data.data;
    },
  });
};

export const useGetBookMarksByUserId = (userId: string) => {
  return useQuery<IBookmarkData>({
    queryKey: ['bookmarks', userId],
    queryFn: async () => {
      const response = await api.get<IBookmarkResponse>(
        `/bookmarker/getBookMarksByUserId/${userId}`
      );
      return response.data.data;
    },
  });
};

export const useGetTotalBookMarkByPostId = (postId: string) => {
  return useQuery<number>({
    queryKey: ['totalBookMark', postId],
    queryFn: async () => {
      const response = await api.get<ITotalBookMarkResponse>(
        `/bookmarker/getTotalBookMarksByPostId/${postId}`
      );
      return response.data.data;
    },
  });
};

export const useGetCommentsByPostId = (postId: string | undefined) => {
  return useQuery<IComment[]>({
    queryKey: ['comments', postId],
    queryFn: async () => {
      const response = await api.get<IResponseGetComments>(
        `/comments/getAllPostsComments/${postId}`
      );
      return response.data.data;
    },
    enabled: !!postId,
  });
};

export const useLikePost = () => {
  return useMutation<ILikePostResponse, Error, ILikePostRequest>({
    mutationFn: async (data: ILikePostRequest) => {
      const response = await api.get<ILikePostResponse>(
        `/posts/like?userId=${data.userId}&postId=${data.postId}`
      );
      return response.data;
    },
  });
};

export const useUnlikePost = () => {
  return useMutation<ILikePostResponse, Error, ILikePostRequest>({
    mutationFn: async (data: ILikePostRequest) => {
      const response = await api.delete<ILikePostResponse>(
        `/posts/unlike?userId=${data.userId}&postId=${data.postId}`
      );
      return response.data;
    },
  });
};

export const useWriteComment = () => {
  const queryClient = useQueryClient();

  return useMutation<string, Error, IWriteCommentRequest>({
    mutationFn: async (data: IWriteCommentRequest) => {
      const response = await api.post<IWriteCommentResponse>(`/comments/save`, {
        postId: data.postId,
        content: data.content,
        userId: data.userId,
      });
      return response.data.data;
    },
    onMutate: async (variables) => {
      await queryClient.cancelQueries({
        queryKey: ['comments', variables.postId],
      });

      const previousComments = queryClient.getQueryData([
        'comments',
        variables.postId,
      ]);

      queryClient.setQueryData(
        ['comments', variables.postId],
        (old: IComment[] = []) => [
          ...old,
          {
            id: `temp-${Date.now()}`, // temporary ID until we get the real one from the server
            postId: variables.postId,
            content: variables.content,
            userId: variables.userId,
            mentionedUserId: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            beLikedBy: [],
          } satisfies IComment,
        ]
      );
      return { previousComments };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['comments', variables.postId],
      });
    },
    onError: (_, variables, context) => {
      queryClient.setQueryData(
        ['comments', variables.postId],
        (context as { previousComments: IComment[] })?.previousComments
      );
    },
  });
};
