import { api } from '@/config/api';
import useAuthStore from '@/stores/use-auth-store';
import { useMutation, useQuery } from '@tanstack/react-query';

export interface IProfileResponse {
  code: number;
  message: string;
  data: IProfileData;
}

export interface IProfileData {
  id: string;
  userId: string;
  bio: string | null;
  profileImage: string | null;
  userLevels: number;
  userPoints: number;
  privateProfile: boolean;
  userName: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface IUserData {
  id: string;
  username: string;
  email: string;
  profileId: string;
  bookMarksId: string;
  phoneNumber: string;
  firstName: string;
  nationality: string[];
  address: Address;
  gender: string;
  birthday: string;
  lastName: string;
  admin: boolean;
  suspended: boolean;
  roleName: string | null;
  roleId: string;
}

export interface IUserResponse {
  code: number;
  message: string;
  data: IUserData;
}

interface IUpdateUserRequest {
  id: string;
  email?: string;
  phoneNumber?: string;
  address?: Address;
  nationality?: string[];
  gender?: string;
  birthday?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
}

interface IUpdateProfileRequest {
  id: string;
  userId: string;
  bio?: string;
  profileImage?: string;
  privateProfile?: boolean;
}

export interface IProfileImageUploadResponse {
  code: number;
  message: string;
  data: string; // The image filename
}

interface IUploadProfileImageRequest {
  userId: string;
  file: File;
}

export interface IUserResponse {
  code: number;
  message: string;
  data: IUserData;
}

export interface IUserData {
  id: string;
  userName: string;
  email: string;
  profileId: string;
  bookMarksId: string;
  phoneNumber: string;
  firstName: string;
  nationality: string[];
  address: Address;
  gender: string;
  birthday: string;
  lastName: string;
  admin: boolean;
  suspended: boolean;
  roleName: string | null;
  roleId: string;
}

export interface IUpdateUserInformationRequest {
  id: string;
  email?: string;
  phoneNumber?: string;
  address?: Address;
  nationality?: string[];
  gender?: string;
  birthday?: string;
  username?: string;
}

interface IUpdatePrivateProfileRequest {
  id: string;
  userId: string;
  privateProfile?: boolean;
}

interface IUpdatePrivateProfileResponse {
  code: number;
  message: string;
  data: string;
}

export interface IPostResponse {
  code: number;
  message: string;
  data: IPost[];
}

export interface IPost {
  id: string;
  authId: string;
  title: string;
  dishId: string | null;
  restaurantId: string;
  tags: string[];
  content: string;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  imageURL: string | null;
  images: string[];
  negativeReview: string | null;
  positiveReview: string | null;
  videoURL: string;
  rating: number;
  beLikedBy: string[];
}

interface IUpdateProfileBioRequest {
  bio: string;
}

export const useUpdatePrivateProfile = () => {
  return useMutation<
    IUpdatePrivateProfileResponse,
    Error,
    IUpdatePrivateProfileRequest
  >({
    mutationFn: async (data: IUpdatePrivateProfileRequest) => {
      const response = await api.post<IUpdatePrivateProfileResponse>(
        `/profiles/updatePrivateProfile`,
        data
      );
      return response.data;
    },
  });
};

export const useGetProfileByUserId = (userId: string | null | undefined) => {
  return useQuery<IProfileData>({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const response = await api.get<IProfileResponse>(
        `/profiles/getProfileByUserId/${userId}`
      );
      return response.data.data;
    },
    enabled: !!userId,
  });
};

export const useGetPostByUserId = ({ userId }: { userId: string | null }) => {
  return useQuery<IPost[]>({
    queryKey: ['posts', userId],
    queryFn: async () => {
      const response = await api.get<IPostResponse>(
        `/posts/getPostsByUserId/${userId}`
      );
      return response.data.data;
    },
    enabled: !!userId,
  });
};

export const useGetProfile = () => {
  const userId = localStorage.getItem('userId');
  return useQuery<IUserData>({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const response = await api.get<IUserResponse>(`/users/${userId}`);
      return response.data.data;
    },
  });
};

// TODO: Add the type
export const useGetFollowing = ({ userId }: { userId: string | null }) => {
  return useQuery({
    queryKey: ['following', userId],
    queryFn: async () => {
      const response = await api.get(`/follower/getFollowing/${userId}`);
      return response.data.data;
    },
    enabled: !!userId,
  });
};

// TODO: Add the type
export const useGetFollower = ({ userId }: { userId: string | null }) => {
  return useQuery({
    queryKey: ['follower', userId],
    queryFn: async () => {
      const response = await api.get(`/follower/getFollower/${userId}`);
      return response.data.data;
    },
    enabled: !!userId,
  });
};

export const useUpdateUser = () => {
  return useMutation<IUserData, Error, IUpdateUserRequest>({
    mutationFn: async (data: IUpdateUserRequest) => {
      const response = await api.put<IUserResponse>(`/users/update`, data);
      return response.data.data;
    },
  });
};

export const useUpdateProfile = () => {
  return useMutation<IProfileData, Error, IUpdateProfileRequest>({
    mutationFn: async (data: IUpdateProfileRequest) => {
      const response = await api.post<IProfileResponse>(
        `/profiles/update`,
        data
      );
      return response.data.data;
    },
  });
};

export const useUpdateProfileBio = () => {
  const { user } = useAuthStore();
  const userId = user?.userId;
  return useMutation<IProfileData, Error, IUpdateProfileBioRequest>({
    mutationFn: async (data: IUpdateProfileBioRequest) => {
      const response = await api.post<IProfileResponse>(
        `/profiles/updateBio/${userId}`,
        data
      );
      return response.data.data;
    },
  });
};

export const useUploadProfileImage = () => {
  return useMutation<
    IProfileImageUploadResponse,
    Error,
    IUploadProfileImageRequest
  >({
    mutationFn: async (data: IUploadProfileImageRequest) => {
      const formData = new FormData();
      formData.append('file', data.file);
      const response = await api.post<IProfileImageUploadResponse>(
        `/profiles/uploadImage/${data.userId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
  });
};

export const useUpdateInformation = () => {
  return useMutation<IUserData, Error, IUpdateUserInformationRequest>({
    mutationFn: async (data: IUpdateUserInformationRequest) => {
      const response = await api.put<IUserResponse>(`/users/update`, data);
      return response.data.data;
    },
  });
};
