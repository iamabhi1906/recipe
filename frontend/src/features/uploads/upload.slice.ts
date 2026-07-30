import { createSlice } from '@reduxjs/toolkit';
import { UploadState } from './upload.types';
import { uploadMultipleThunk, uploadSingleThunk } from './upload.action';

const initialState: UploadState = {
  uploading: false,
  error: null,
};

export const uploadSlice = createSlice({
  name: 'uploads',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadSingleThunk.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadSingleThunk.fulfilled, (state) => {
        state.uploading = false;
      })
      .addCase(uploadSingleThunk.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload as string;
      })
      .addCase(uploadMultipleThunk.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadMultipleThunk.fulfilled, (state) => {
        state.uploading = false;
      })
      .addCase(uploadMultipleThunk.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload as string;
      });
  },
});

export default uploadSlice.reducer;
