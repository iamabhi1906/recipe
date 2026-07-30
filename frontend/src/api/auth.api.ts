import { apiClient } from './client';
import {
  AuthResponse,
  SignInCredentials,
  SignUpCredentials,
  VerifyOtpCredentials,
  User,
} from '@/src/features/auth/auth.types';

export const authApi = {
  async signIn(credentials: SignInCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/signin', credentials);
    return response.data;
  },

  async signUp(credentials: SignUpCredentials): Promise<{ message: string; user: User }> {
    const response = await apiClient.post<{ message: string; user: User }>('/auth/signup', credentials);
    return response.data;
  },

  async verifyOtp(credentials: VerifyOtpCredentials): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/verify-otp', credentials);
    return response.data;
  },

  async resendOtp(email: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/resend-otp', { email });
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await apiClient.get<User>('/auth/me');
    return response.data;
  },

  async signOut(): Promise<void> {
    await apiClient.post('/auth/signout');
  },
};
