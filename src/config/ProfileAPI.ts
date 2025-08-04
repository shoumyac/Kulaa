import { api } from '@/config/api';

export interface ProfileData {
  id: string;
  userId: string;
  bio: string | null;
  profileImage: string | null;
  userLevels: number;
  userPoints: number;
  privateProfile: boolean;
}

export interface AccountPrivacyResponse {
  code: number;
  message: string;
  data: boolean;
}

export interface ProfileResponse {
  code: number;
  message: string;
  data: ProfileData | null;
}

// Separate response type for image upload since it returns a different format
export interface ProfileImageUploadResponse {
  code: number;
  message: string;
  data: string; // The image filename
}

export interface UpdateProfileRequest {
  id: string;
  userId: string;
  bio?: string;
  profileImage?: string;
  userLevels?: number;
  userPoints?: number;
  privateProfile?: boolean;
}

export interface UpdateAccountPrivacyRequest {
  userId: string;
  accountPrivacy: boolean;
}

export interface UpdateAccountPrivacyResponse {
  code: number;
  message: string;
  data: boolean;
}

export const getProfileByUserId = async (
  userId: string
): Promise<ProfileResponse> => {
  try {
    const response = await api.get<ProfileResponse>(
      `/profiles/getProfileByUserId/${userId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};

export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<ProfileResponse> => {
  try {
    const response = await api.put<ProfileResponse>('/profiles/update', data);
    return response.data;
  } catch (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
};

export const uploadProfileImage = async (
  userId: string,
  file: File
): Promise<ProfileImageUploadResponse> => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post<ProfileImageUploadResponse>(
      `/profiles/uploadImage/${userId}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error uploading profile image:', error);
    throw error;
  }
};

export const getAccountPrivacy = async (
  userId: string
): Promise<AccountPrivacyResponse> => {
  try {
    const response = await api.get<AccountPrivacyResponse>(
      `/profiles/getAccountPrivacy/${userId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching account privacy:', error);
    throw error;
  }
};

export const updateAccountPrivacy = async (
  data: UpdateAccountPrivacyRequest
): Promise<UpdateAccountPrivacyResponse> => {
  try {
    const response = await api.post<UpdateAccountPrivacyResponse>(
      '/profiles/updateAccountPrivacy',
      data
    );
    return response.data;
  } catch (error) {
    console.error('Error updating account privacy:', error);
    throw error;
  }
};
