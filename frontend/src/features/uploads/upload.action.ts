import { createAsyncThunk } from '@reduxjs/toolkit';
import { uploadsApi } from '@/src/api/uploads.api';
import { UploadFolder } from './upload.types';

export const uploadSingleThunk = createAsyncThunk(
  'uploads/uploadSingle',
  async ({ file, folder }: { file: File; folder?: UploadFolder }, { rejectWithValue }) => {
    try {
      const res = await uploadsApi.uploadSingle(file, folder);
      return res.url;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload image');
    }
  },
);

export const uploadMultipleThunk = createAsyncThunk(
  'uploads/uploadMultiple',
  async ({ files, folder }: { files: File[]; folder?: UploadFolder }, { rejectWithValue }) => {
    try {
      const res = await uploadsApi.uploadMultiple(files, folder);
      return res.urls;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload images');
    }
  },
);
