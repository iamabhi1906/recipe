import { createSlice } from '@reduxjs/toolkit';
import { IngredientState } from './ingredient.types';
import { fetchIngredientsThunk } from './ingredient.action';

const initialState: IngredientState = {
  ingredients: [],
  loading: false,
  error: null,
};

export const ingredientSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredientsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIngredientsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.ingredients = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchIngredientsThunk.rejected, (state, action) => {
        state.loading = false;
        state.ingredients = [];
        state.error = action.payload as string;
      });
  },
});

export default ingredientSlice.reducer;
