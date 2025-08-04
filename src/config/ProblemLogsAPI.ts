import { api } from '@/config/api';

export interface ProblemLogRequest {
  email?: string;
  phoneNumber?: string;
  description: string;
  screenshots?: File[];
}

export interface ProblemLogResponse {
  code: number;
  message: string;
  data: string | null;
}

export interface ProblemLog {
  id: string;
  email: string;
  userId?: string;
  phoneNumber: string;
  description: string;
  screenshotPaths: string[];
  createdAt: string;
}

export interface ProblemLogDetailResponse {
  code: number;
  message: string;
  data: ProblemLog | null;
}

export const submitProblemLog = async (
  data: ProblemLogRequest
): Promise<ProblemLogResponse> => {
  try {
    const formData = new FormData();

    if (data.email) formData.append('email', data.email);
    if (data.phoneNumber) formData.append('phoneNumber', data.phoneNumber);
    formData.append('description', data.description);

    if (data.screenshots) {
      data.screenshots.forEach((file) => {
        formData.append('screenshots', file);
      });
    }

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
  } catch (error) {
    console.error('Error submitting problem log:', error);
    throw error;
  }
};

export const getProblemLog = async (
  reportId: string
): Promise<ProblemLogDetailResponse> => {
  try {
    const response = await api.get<ProblemLogDetailResponse>(
      `/problemLogs/report/${reportId}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching problem log:', error);
    throw error;
  }
};
