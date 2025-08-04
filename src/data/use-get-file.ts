import { useQuery } from '@tanstack/react-query';
import { api } from '@/config/api';

export const useGetFile = (fileName: string | null | undefined) => {
  return useQuery({
    queryKey: ['file', fileName],
    queryFn: async () => {
      const response = await api.get(`/files/${fileName}`, {
        responseType: 'blob',
      });
      return response.data;
    },
    enabled: !!fileName,
  });
};

export const useGetFiles = (fileNames: string[]) => {
  return useQuery({
    queryKey: ['files', fileNames],
    queryFn: async () => {
      const responses = await Promise.all(
        fileNames.map((fileName) =>
          api.get(`/files/${fileName}`, {
            responseType: 'blob',
          })
        )
      );
      return responses;
    },
    enabled: !!fileNames.length,
  });
};
