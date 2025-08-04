import { api } from '@/config/api';
import useAuthStore from '@/stores/use-auth-store';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface INotificationPreferencesRequest {
  promoEmails: boolean;
  personalUpdates: boolean;
  restaurantUpdates: boolean;
  accountPrivacy: boolean;
}

interface INotificationPreferencesResponse {
  code: number;
  message: string;
  data: boolean[];
}

export const useUpdateEmailNotificationPreference = () => {
  const { user } = useAuthStore();

  if (!user) {
    throw new Error('User is not available');
  }

  const queryClient = useQueryClient();

  return useMutation<
    INotificationPreferencesResponse,
    Error,
    INotificationPreferencesRequest
  >({
    mutationFn: async (data: INotificationPreferencesRequest) => {
      const response = await api.post<INotificationPreferencesResponse>(
        `/profiles/updateNotificationPreference`,
        {
          ...data,
          userId: user.userId,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['emailNotificationPreference', user.userId],
      });
    },
  });
};

export const useGetEmailNotificationPreference = () => {
  const { user } = useAuthStore();

  if (!user) {
    throw new Error('User is not available');
  }

  return useQuery<boolean[]>({
    queryKey: ['emailNotificationPreference', user.userId],
    queryFn: async () => {
      const response = await api.get<INotificationPreferencesResponse>(
        `/profiles/getNotificationPreference/${user.userId}`
      );
      return response.data.data;
    },
  });
};

interface IAccountPrivacyRequest {
  accountPrivacy: boolean;
}

interface IAccountPrivacyResponse {
  code: number;
  message: string;
  data: boolean;
}

export const useUpdateAccountPrivacy = () => {
  const { user } = useAuthStore();

  if (!user) {
    throw new Error('User is not available');
  }

  const queryClient = useQueryClient();

  return useMutation<IAccountPrivacyResponse, Error, IAccountPrivacyRequest>({
    mutationFn: async (data: IAccountPrivacyRequest) => {
      const response = await api.post<IAccountPrivacyResponse>(
        `/profiles/updateAccountPrivacy`,
        {
          ...data,
          userId: user.userId,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['accountPrivacy', user.userId],
      });
    },
  });
};

export const useGetAccountPrivacy = () => {
  const { user } = useAuthStore();

  if (!user) {
    throw new Error('User is not available');
  }

  return useQuery<boolean>({
    queryKey: ['accountPrivacy', user.userId],
    queryFn: async () => {
      const response = await api.get<IAccountPrivacyResponse>(
        `/profiles/getAccountPrivacy/${user.userId}`
      );
      return response.data.data;
    },
  });
};

interface ProblemLogRequest {
  email?: string;
  phoneNumber?: string;
  description: string;
  screenshots?: File[];
}

interface ProblemLogResponse {
  code: number;
  message: string;
  data: boolean;
}

export const useSubmitProblemLog = () => {
  return useMutation<ProblemLogResponse, Error, ProblemLogRequest>({
    mutationFn: async (data: ProblemLogRequest) => {
      const formData = new FormData();

      if (data.email) formData.append('email', data.email);
      if (data.phoneNumber) formData.append('phoneNumber', data.phoneNumber);
      formData.append('description', data.description);

      if (data.screenshots) {
        data.screenshots.forEach((file) => {
          formData.append('screenshots', file);
        });
      }

      console.log(formData);

      const response = await api.post<ProblemLogResponse>(
        '/problemLogs/report',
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
