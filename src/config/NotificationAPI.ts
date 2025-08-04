import { api } from '@/config/api';

export interface NotificationPreferences {
  userId: string;
  promoEmails: boolean;
  personalUpdates: boolean;
  restaurantUpdates: boolean;
}

export interface NotificationPreferencesResponse {
  code: number;
  message: string;
  data: boolean[];
}

export const getNotificationPreference = async (
  userId: string
): Promise<NotificationPreferencesResponse> => {
  try {
    const response = await api.get<NotificationPreferencesResponse>(
      `/profiles/getNotificationPreference/${userId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching notification preferences:', error);
    throw error;
  }
};

export const updateNotificationPreference = async (
  data: NotificationPreferences
): Promise<NotificationPreferencesResponse> => {
  try {
    const response = await api.post<NotificationPreferencesResponse>(
      '/profiles/updateNotificationPreference',
      data
    );
    return response.data;
  } catch (error) {
    console.error('Error updating notification preferences:', error);
    throw error;
  }
};
