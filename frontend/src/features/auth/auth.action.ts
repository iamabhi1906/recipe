import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '@/src/api/auth.api';
import { SignInCredentials, SignUpCredentials, VerifyOtpCredentials } from './auth.types';

export const signInThunk = createAsyncThunk(
  'auth/signIn',
  async (credentials: SignInCredentials, { rejectWithValue }) => {
    try {
      const data = await authApi.signIn(credentials);
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to sign in');
    }
  },
);

export const signUpThunk = createAsyncThunk(
  'auth/signUp',
  async (credentials: SignUpCredentials, { rejectWithValue }) => {
    try {
      return await authApi.signUp(credentials);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to sign up');
    }
  },
);

export const verifyOtpThunk = createAsyncThunk(
  'auth/verifyOtp',
  async (credentials: VerifyOtpCredentials, { rejectWithValue }) => {
    try {
      return await authApi.verifyOtp(credentials);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to verify OTP');
    }
  },
);

export const resendOtpThunk = createAsyncThunk(
  'auth/resendOtp',
  async (email: string, { rejectWithValue }) => {
    try {
      return await authApi.resendOtp(email);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to resend OTP');
    }
  },
);

export const fetchMeThunk = createAsyncThunk(
  'auth/fetchMe',
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.getMe();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
    }
  },
);

export const signOutThunk = createAsyncThunk(
  'auth/signOut',
  async () => {
    try {
      await authApi.signOut();
    } catch {
      // Ignore network error on logout
    }
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  },
);
