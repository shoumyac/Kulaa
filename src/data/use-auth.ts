import { useMutation } from '@tanstack/react-query';
import { api } from '@/config/api';

interface ILoginRequest {
  emailOrPhoneNumber: string;
  password: string;
}

interface ILoginResponse {
  code: number;
  message: string;
  data: ILoginData;
}

interface ILoginData {
  userId: string;
  username: string;
  token: string;
}

interface ISendEmailRequest {
  email: string;
}

interface ISendEmailResponse {
  code: number;
  message: string;
}

interface IVerifyEmailCodeRequest {
  email: string;
  code: string;
}

interface IVerifyEmailCodeResponse {
  code: number;
  message: string;
}

interface ISignupResponse {
  message: string;
  userId?: number;
  code: number;
  success?: boolean;
}

interface ISignupRequest {
  email: string;
  registrationMethod: string;
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  admin: boolean;
  phoneNumber?: string;
  roleId?: string;
}

export const useLogin = () => {
  return useMutation<ILoginData, Error, ILoginRequest>({
    mutationFn: async (data: ILoginRequest) => {
      const response = await api.post<ILoginResponse>(`/users/login`, data);
      return response.data.data;
    },
  });
};

export const useSendEmail = () => {
  return useMutation<ISendEmailResponse, Error, ISendEmailRequest>({
    mutationFn: async (data: ISendEmailRequest) => {
      const response = await api.post<ISendEmailResponse>(
        `/users/sendEmail`,
        null,
        {
          params: {
            to: data.email,
            subject: 'Verification Code',
            text: 'Your verification code is ',
          },
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    },
  });
};

export const useVerifyEmailCode = () => {
  return useMutation<IVerifyEmailCodeResponse, Error, IVerifyEmailCodeRequest>({
    mutationFn: async (data: IVerifyEmailCodeRequest) => {
      const response = await api.post<IVerifyEmailCodeResponse>(
        `/users/verifyEmailCode1`,
        new URLSearchParams({
          email: data.email,
          code: data.code,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );
      return response.data;
    },
  });
};

export const useSignup = () => {
  return useMutation<ISignupResponse, Error, ISignupRequest>({
    mutationFn: async (data: ISignupRequest) => {
      const response = await api.post<ISignupResponse>(`/users/save`, data);
      return response.data;
    },
  });
};
