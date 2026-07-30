import { createSlice } from '@reduxjs/toolkit';
import { CategoryState } from './category.types';
import { fetchCategoriesThunk, fetchCategoryBySlugThunk } from './category.action';

const initialState: CategoryState = {
  categories: [],
  selectedCategory: null,
  loading: false,
  error: null,
};

export const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoriesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoriesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchCategoriesThunk.rejected, (state, action) => {
        state.loading = false;
        state.categories = [];
        state.error = action.payload as string;
      })
      .addCase(fetchCategoryBySlugThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategoryBySlugThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategory = action.payload || null;
      })
      .addCase(fetchCategoryBySlugThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default categorySlice.reducer;
