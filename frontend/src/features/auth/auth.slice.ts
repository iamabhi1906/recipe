import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from './auth.types';
import { fetchMeThunk, resendOtpThunk, signInThunk, signOutThunk, signUpThunk, verifyOtpThunk } from './auth.action';

const initialState: AuthState = {
  user: null,
  accessToken: typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null,
  refreshToken: typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null,
  isAuthenticated: false,
  loading: false,
  otpLoading: false,
  otpSuccess: null,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
    clearOtpStatus: (state) => {
      state.otpSuccess = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signInThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
      })
      .addCase(signInThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(signUpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUpThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(signUpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(verifyOtpThunk.pending, (state) => {
        state.otpLoading = true;
        state.error = null;
        state.otpSuccess = null;
      })
      .addCase(verifyOtpThunk.fulfilled, (state) => {
        state.otpLoading = false;
        state.otpSuccess = 'Email verified successfully! You can now sign in.';
      })
      .addCase(verifyOtpThunk.rejected, (state, action) => {
        state.otpLoading = false;
        state.error = action.payload as string;
      })
      .addCase(resendOtpThunk.pending, (state) => {
        state.otpLoading = true;
        state.error = null;
        state.otpSuccess = null;
      })
      .addCase(resendOtpThunk.fulfilled, (state) => {
        state.otpLoading = false;
        state.otpSuccess = 'A new verification code has been sent to your email.';
      })
      .addCase(resendOtpThunk.rejected, (state, action) => {
        state.otpLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchMeThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchMeThunk.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(signOutThunk.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearAuthError, clearOtpStatus } = authSlice.actions;
export default authSlice.reducer;
