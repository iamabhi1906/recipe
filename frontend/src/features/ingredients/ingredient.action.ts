import { createAsyncThunk } from '@reduxjs/toolkit';
import { ingredientsApi } from '@/src/api/ingredients.api';

export const fetchIngredientsThunk = createAsyncThunk(
  'ingredients/fetchAll',
  async (search: string | undefined, { rejectWithValue }) => {
    try {
      return await ingredientsApi.getAll(search);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch ingredients');
    }
  },
);
