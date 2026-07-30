import { createAsyncThunk } from '@reduxjs/toolkit';
import { categoriesApi } from '@/src/api/categories.api';

export const fetchCategoriesThunk = createAsyncThunk(
  'categories/fetchAll',
  async (search: string | undefined, { rejectWithValue }) => {
    try {
      return await categoriesApi.getAll(search);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
    }
  },
);

export const fetchCategoryBySlugThunk = createAsyncThunk(
  'categories/fetchBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      return await categoriesApi.getOne(slug);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch category');
    }
  },
);
