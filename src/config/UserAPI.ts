import { api } from '@/config/api';

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UserData {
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

export interface UserResponse {
  code: number;
  message: string;
  data: UserData | string;
}

export interface UpdateUserRequest {
  id: string;
  email?: string;
  phoneNumber?: string;
  address?: Address;
  nationality?: string[];
  gender?: string;
  birthday?: string;
  username?: string;
}

export interface DeleteUserResponse {
  code: number;
  message: string;
  data: null | string;
}

export const getUser = async (userId: string): Promise<UserResponse> => {
  try {
    const response = await api.get<UserResponse>(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

export const updateUser = async (
  data: UpdateUserRequest
): Promise<UserResponse> => {
  try {
    const response = await api.put<UserResponse>('/users/update', data);
    return response.data;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

export const deleteUser = async (
  userId: string
): Promise<DeleteUserResponse> => {
  try {
    const response = await api.delete<DeleteUserResponse>(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};
